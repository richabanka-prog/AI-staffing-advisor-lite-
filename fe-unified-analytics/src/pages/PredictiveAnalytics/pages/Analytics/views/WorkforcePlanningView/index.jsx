import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Repeat, Search, Sparkles } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { Typography } from "@mui/material";

import {
  WFP_TABLE_TAB_PARAM,
  WFP_TABLE_TABS,
  ANALYTICS_WFP_PARAMS,
} from "../../../Overview/redirectHelpers";
import { SCROLL_TARGETS } from "../../scrollTargets";
import { useScrollHighlight } from "../../../../../../utils/useScrollHighlight";
import { HighlightTarget } from "../../styles";

import Chart from "../../../../../../components/common/Chart";
import UdsDropdown from "../../../../../../components/common/Dropdown";
import AddFiltersButton from "../../components/AddFiltersButton";
import LocalFilterChips from "../../components/AddFiltersButton/LocalFilterChips";
import { getFilterSections } from "../../components/AddFiltersButton/configs";
import { useFetchWorkforcePlanningRecommendation } from "../../../../../../api/predictiveAnalytics";
import { useFetchWidgetData } from "../../../../../../api/common";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../../../constants/AppConstants";
import { useGlobalFiltersStore } from "../../../../../../stores/global";
import {
  REALLOCATION_TABLE_CONFIG,
  REDEPLOYMENT_TABLE_CONFIG,
} from "../../apiBuilders/WorkforcePlanningTables";
import {
  ViewWrapper,
  InfoBanner,
  Card,
  Divider,
  CardHeader,
  HeaderIconWrap,
  HeaderText,
  CardBody,
  Label,
  LabelRow,
  SliderRow,
  SliderWrap,
  SliderTrack,
  SliderEnds,
  NumberInput,
  ApplyButton,
  FunnelArea,
  DividerOverlay,
  DividerLine,
  FunnelStagesRow,
  FunnelStageCol,
  FunnelStageLabel,
  FunnelStageValueRow,
  FunnelStageValue,
  FunnelStageBump,
  FunnelChartHolder,
  FunnelLoadingOverlay,
  FunnelLoadingCenter,
  CraftingText,
  SkeletonBar,
  Legend,
  LegendItem,
  LegendDot,
  TableHeaderRow,
  Pills,
  Pill,
  TableScroll,
  Table,
  Th,
  Td,
  Avatar,
  RecruiterCell,
  SuggestionCell,
  BandwidthChip,
  BandwidthChangeCell,
  Footer,
  PageBtn,
  SearchBox,
  SearchInput,
  Dropdown,
} from "./styles";

const ORIGINAL_COLOR = "#525DC2";
const PREDICTION_COLOR = "#B4BBE8";

// Derive a short display name + 2-letter initials from a name or email value.
const formatName = (value) => {
  if (!value) return "—";
  const raw = String(value);
  const local = raw.includes("@") ? raw.split("@")[0] : raw;
  const cleaned = local.replace(/[._]+/g, " ").trim();
  return cleaned
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
};

const initialsFromName = (value) => {
  const name = formatName(value);
  if (name === "—") return "?";
  const parts = name.split(" ").filter(Boolean);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase() || "?";
};

// Order funnel stages by stage_order; Withdrawn (stage_order 99) lands last by design.
const sortStages = (stages = []) =>
  [...stages].sort((a, b) => (a.stage_order ?? 0) - (b.stage_order ?? 0));

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

// Build the areaspline funnel chart options. Renders an Original series and, when
// prediction data is present, a lighter Prediction overlay series.
const buildFunnelChart = ({ stages, showPrediction }) => {
  const originalData = stages.map((s, i) => ({ y: s.total_count ?? 0, name: s.stage, x: i }));
  const series = [
    { name: "Original", type: "areaspline", data: originalData, color: ORIGINAL_COLOR },
  ];

  if (showPrediction) {
    const predictionData = stages.map((s, i) => ({
      y: (s.total_count ?? 0) + (s.total_bump_to_hit_target ?? 0),
      name: s.stage,
      x: i,
    }));
    series.unshift({
      name: "Prediction",
      type: "areaspline",
      data: predictionData,
      color: PREDICTION_COLOR,
    });
  }

  return {
    chart: {
      type: "areaspline",
      height: 220,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      backgroundColor: "transparent",
    },
    title: { text: "" },
    credits: { enabled: false },
    legend: { enabled: false },
    tooltip: { enabled: false },
    xAxis: {
      labels: { enabled: false },
      // Stage dividers are drawn once as a CSS overlay (DividerOverlay) spanning the
      // label row + chart so they stay aligned with the grid columns.
      lineWidth: 0,
      tickLength: 0,
      minPadding: 0,
      maxPadding: 0,
      gridLineWidth: 0,
    },
    yAxis: { visible: false, min: 0 },
    plotOptions: {
      areaspline: { marker: { enabled: false }, lineWidth: 0, fillOpacity: 0.85 },
      series: { animation: false },
    },
    series,
  };
};

const WorkforcePlanningView = ({
  selectedPersonaType,
  selectedPersona,
  localFilters,
  handleFilterChange,
  suggestions = {},
  managers = [],
  recruiters = [],
  advancedFilters,
}) => {
  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const clientId = globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
  const personaId = selectedPersona?.id;

  // Global Analytics filter bar (Client / Cost center / Region) reduced into a
  // map so WFP queries honor it, mirroring the other Analytics sub-tabs.
  const advancedFiltersMap = useMemo(
    () =>
      advancedFilters?.reduce(
        (acc, item) => ({ ...acc, [item.field]: String(item.value).replaceAll(",", "^,") }),
        {}
      ) || {},
    [advancedFilters]
  );

  const filterSections = useMemo(
    () => getFilterSections({ persona: selectedPersonaType, tab: "workforce-planning" }),
    [selectedPersonaType]
  );

  // Persona id resolution (matches OrdersView): manager → manager_id, recruiter → recruiter_id.
  const personaPayload = useMemo(() => {
    const p = {};
    if (selectedPersonaType === "manager" && personaId) p.manager_id = personaId;
    if (selectedPersonaType === "recruiter" && personaId) p.recruiter_id = personaId;
    // AddFilters overrides (TA Lead narrows by chosen manager/recruiter).
    if (localFilters?.managerIdFilter) p.manager_id = localFilters.managerIdFilter;
    if (localFilters?.recruiterIdFilter) p.recruiter_id = localFilters.recruiterIdFilter;
    return p;
  }, [
    selectedPersonaType,
    personaId,
    localFilters?.managerIdFilter,
    localFilters?.recruiterIdFilter,
  ]);

  // --- What-if + funnel (single endpoint) -------------------------------------------
  // targetDrop 0 → default funnel + avg_time_to_fill. Apply sets targetDrop > 0.
  const [targetDrop, setTargetDrop] = useState(0);
  const [sliderValue, setSliderValue] = useState(0);
  const [sliderTouched, setSliderTouched] = useState(false);

  const recommendPayload = useMemo(() => {
    if (!clientId) return null;
    return { client_id: clientId, target_drop: targetDrop, ...personaPayload };
  }, [clientId, targetDrop, personaPayload]);

  const recommendQuery = useFetchWorkforcePlanningRecommendation(recommendPayload, !!clientId);
  const recommendData = recommendQuery?.data?.data;
  const isFunnelLoading = recommendQuery?.isPending || recommendQuery?.isFetching;

  const avgTimeToFill = recommendData?.avg_time_to_fill ?? null;
  // Drop the "Withdrawn" stage — it's drop-off, not a funnel step, and including it
  // spiked the areaspline's right edge upward. Removing it makes the funnel trend
  // down to the lowest stage (matches Figma).
  const stages = useMemo(
    () =>
      sortStages(
        (recommendData?.stage_summary || []).filter(
          (s) => String(s.stage).toLowerCase() !== "withdrawn"
        )
      ),
    [recommendData]
  );
  const showPrediction =
    targetDrop > 0 && stages.some((s) => (s.total_bump_to_hit_target ?? 0) > 0);

  // Seed the slider to the current avg time-to-fill the first time it arrives.
  useEffect(() => {
    if (avgTimeToFill != null && !sliderTouched) {
      setSliderValue(Math.round(avgTimeToFill));
    }
  }, [avgTimeToFill, sliderTouched]);

  const sliderMax = Math.max(1, Math.round(avgTimeToFill ?? 100));

  const handleSliderChange = (val) => {
    setSliderTouched(true);
    // Keep whole numbers only — guards against fractional input typed into the box.
    setSliderValue(Math.min(Math.floor(Number(val) || 0), sliderMax));
  };

  const handleApply = () => {
    if (avgTimeToFill == null) return;
    // Compute the drop from the rounded current value (the "Current: N" shown on the
    // slider) so target_drop is always a whole number, matching the integer slider.
    const drop = Math.max(0, Math.round(avgTimeToFill) - sliderValue);
    setTargetDrop(drop);
  };

  const chartOptions = useMemo(
    () => buildFunnelChart({ stages, showPrediction }),
    [stages, showPrediction]
  );

  // --- Manager Recruiter-orders table -----------------------------------------------
  const showRecruiterTable = selectedPersonaType === "manager";

  // Preselect the table tab from the ?wfpTableTab= param written by the Overview
  // Reallocation / Redeployment "Workforce planner →" CTAs (consumed once on mount).
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTableTab =
    searchParams.get(WFP_TABLE_TAB_PARAM) === WFP_TABLE_TABS.REDEPLOYMENT
      ? WFP_TABLE_TABS.REDEPLOYMENT
      : WFP_TABLE_TABS.REALLOCATION;
  const [activeTab, setActiveTab] = useState(initialTableTab);
  const wfpTabSeededRef = useRef(false);
  useEffect(() => {
    if (wfpTabSeededRef.current) return;
    if (searchParams.get(WFP_TABLE_TAB_PARAM)) {
      // Functional updater so this commutes with the concurrent ?highlight= clear.
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete(WFP_TABLE_TAB_PARAM);
          return next;
        },
        { replace: true }
      );
    }
    wfpTabSeededRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll + pulse the recruiter-orders table when redirected with the matching highlight.
  const { registerTarget, highlightedId } = useScrollHighlight({ ready: showRecruiterTable });

  // Recruiter scope for the table: "" = All recruiters (default).
  const [selectedRecruiterId, setSelectedRecruiterId] = useState("");
  const recruiterSeedRef = useRef(false);

  // (1) Redirect seed: a "reallocation"/"open recruiter" CTA writes the WFP-namespaced
  // recruiter param. Consume it into the dropdown selection, then clear-on-consume.
  useEffect(() => {
    if (recruiterSeedRef.current) return;
    const fromUrl = searchParams.get(ANALYTICS_WFP_PARAMS.recruiterIdFilter);
    if (fromUrl) {
      setSelectedRecruiterId(String(fromUrl));
      recruiterSeedRef.current = true;
      // Functional updater so this commutes with the concurrent ?highlight= clear.
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete(ANALYTICS_WFP_PARAMS.recruiterIdFilter);
          return next;
        },
        { replace: true }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // (2) Fallback: a manually-applied AddFilters recruiter chip (personaPayload) also
  // pre-selects the dropdown, if no URL redirect seed took it first.
  useEffect(() => {
    if (recruiterSeedRef.current) return;
    if (personaPayload.recruiter_id) {
      setSelectedRecruiterId(String(personaPayload.recruiter_id));
      recruiterSeedRef.current = true;
    }
  }, [personaPayload.recruiter_id]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Recruiter dropdown options: "All recruiters" default + the team's recruiters.
  const recruiterOptions = useMemo(
    () => [
      { id: "", name: "All recruiters" },
      ...recruiters.map((r) => ({ id: String(r.id), name: r.name || r.email || String(r.id) })),
    ],
    [recruiters]
  );
  const selectedRecruiterOption = useMemo(
    () => recruiterOptions.find((o) => o.id === selectedRecruiterId) || recruiterOptions[0],
    [recruiterOptions, selectedRecruiterId]
  );

  // Debounce search (400ms) — mirrors BreakdownTable.
  const debounceRef = useRef(null);
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 400);
    return () => debounceRef.current && clearTimeout(debounceRef.current);
  }, [searchInput]);

  // Reset paging when switching Reallocation/Redeployment.
  useEffect(() => {
    setPage(1);
  }, [activeTab]);

  const tableConfig =
    activeTab === "reallocation" ? REALLOCATION_TABLE_CONFIG : REDEPLOYMENT_TABLE_CONFIG;

  const tableArgs = useMemo(
    () => ({
      filters: { ...globalFilters, ...advancedFiltersMap },
      searchFilter: search,
      pageNumber: page,
      pageSize,
      managerId: personaPayload.manager_id,
      // Recruiter scope: the dropdown selection wins; otherwise fall back to a
      // redirect-seeded recruiter (localFilters.recruiterIdFilter → personaPayload).
      recruiterId: selectedRecruiterId || personaPayload.recruiter_id,
    }),
    [
      globalFilters,
      advancedFiltersMap,
      search,
      page,
      pageSize,
      personaPayload.manager_id,
      personaPayload.recruiter_id,
      selectedRecruiterId,
    ]
  );

  const tableQuery = useFetchWidgetData({
    queryKey: tableConfig.buildQueryKey(tableArgs),
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    apiIdentifier: tableConfig.identifierKey,
    payload: tableConfig.buildPayload(tableArgs),
    enabled: showRecruiterTable && !!clientId,
  });

  const tableRows = tableQuery?.data?.data?.data || [];
  const tableLoading = showRecruiterTable && (tableQuery?.isPending || tableQuery?.isFetching);
  const totalCount = tableRows?.[0]?.total_count ?? tableRows.length;

  const rangeStart = tableRows.length ? (page - 1) * pageSize + 1 : 0;
  const rangeEnd = Math.min((page - 1) * pageSize + tableRows.length, totalCount);
  const canNext = tableRows.length === pageSize;

  return (
    <ViewWrapper id="workforce-planning-view">
      {filterSections?.length ? (
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <AddFiltersButton
            sections={filterSections}
            value={localFilters || {}}
            suggestions={suggestions}
            managers={managers}
            recruiters={recruiters}
            onFilterChange={handleFilterChange}
          />
          <LocalFilterChips
            sections={filterSections}
            value={localFilters || {}}
            suggestions={suggestions}
            managers={managers}
            recruiters={recruiters}
            onFilterChange={handleFilterChange}
          />
        </div>
      ) : null}
      {/* What-if Simulation + Current Funnel State — single combined card (per Figma) */}
      <Card>
        <CardHeader>
          <HeaderIconWrap>
            <Sparkles size={16} />
          </HeaderIconWrap>
          <HeaderText>
            <Typography variant="subtitle2SemiBold" color="#1A202C">
              What-if Simulation
            </Typography>
            <Typography variant="body1Regular" color="#718096">
              Experiment with different time-to-fill targets and see their impact on funnel
              performance.
            </Typography>
          </HeaderText>
        </CardHeader>
        <CardBody>
          <LabelRow>
            <Label as="div">
              <Typography variant="body1Medium" color="#1A202C">
                Reduce time to fill to
              </Typography>
            </Label>
            <NumberInput>
              <input
                type="number"
                step="1"
                value={sliderValue}
                onChange={(e) => handleSliderChange(e.target.value)}
              />
              <Typography variant="body1Regular" color="text.darker">
                days
              </Typography>
            </NumberInput>
          </LabelRow>
          <SliderRow>
            <SliderWrap>
              <SliderTrack
                type="range"
                min="0"
                max={sliderMax}
                step="1"
                value={sliderValue}
                style={{ "--fill": `${sliderMax ? (sliderValue / sliderMax) * 100 : 0}%` }}
                onChange={(e) => handleSliderChange(e.target.value)}
              />
              <SliderEnds>
                <span>0</span>
                <span>Current: {avgTimeToFill != null ? Math.round(avgTimeToFill) : "—"}</span>
              </SliderEnds>
            </SliderWrap>
          </SliderRow>
          <ApplyButton onClick={handleApply} disabled={isFunnelLoading || avgTimeToFill == null}>
            Apply change
          </ApplyButton>
        </CardBody>

        <Divider />

        <CardHeader style={{ paddingTop: 0 }}>
          <HeaderText>
            <Typography variant="subtitle2Medium" color="#1A202C">
              Current Funnel State
            </Typography>
          </HeaderText>
        </CardHeader>
        {isFunnelLoading ? (
          <FunnelLoadingOverlay>
            <FunnelStagesRow $count={Math.max(stages.length, 7)}>
              {Array.from({ length: Math.max(stages.length, 7) }).map((_, i) => (
                <FunnelStageCol key={i}>
                  <SkeletonBar $w="70%" $h={10} />
                  <SkeletonBar $w="45%" $h={16} />
                </FunnelStageCol>
              ))}
            </FunnelStagesRow>
            <FunnelChartHolder>
              <Chart options={buildFunnelChart({ stages, showPrediction: false })} />
            </FunnelChartHolder>
            <FunnelLoadingCenter>
              <Sparkles size={28} color="#7C5CFC" />
              <CraftingText>Crafting your adventure plan...</CraftingText>
            </FunnelLoadingCenter>
            <Legend>
              <LegendItem>
                <SkeletonBar $w={80} $h={14} />
              </LegendItem>
              <LegendItem>
                <SkeletonBar $w={80} $h={14} />
              </LegendItem>
            </Legend>
          </FunnelLoadingOverlay>
        ) : (
          <>
            <FunnelArea>
              {/* Single set of dividers at equal i/N boundaries, spanning the label
                  row + chart so both align (Figma). */}
              <DividerOverlay>
                {stages.slice(1).map((s, i) => (
                  <DividerLine key={s.stage} $left={((i + 1) / stages.length) * 100} />
                ))}
              </DividerOverlay>
              <FunnelStagesRow $count={stages.length || 1}>
                {stages.map((s) => (
                  <FunnelStageCol key={s.stage}>
                    <FunnelStageLabel>{s.stage}</FunnelStageLabel>
                    <FunnelStageValueRow>
                      <FunnelStageValue>{(s.total_count ?? 0).toLocaleString()}</FunnelStageValue>
                      {showPrediction && (s.total_bump_to_hit_target ?? 0) > 0 && (
                        <FunnelStageBump>
                          +{Math.round(s.total_bump_to_hit_target).toLocaleString()} needed
                        </FunnelStageBump>
                      )}
                    </FunnelStageValueRow>
                  </FunnelStageCol>
                ))}
              </FunnelStagesRow>
              <FunnelChartHolder>
                <Chart options={chartOptions} />
              </FunnelChartHolder>
            </FunnelArea>
            <Legend>
              {showPrediction && (
                <LegendItem>
                  <LegendDot $color={PREDICTION_COLOR} /> Prediction
                </LegendItem>
              )}
              <LegendItem>
                <LegendDot $color={ORIGINAL_COLOR} /> Original
              </LegendItem>
            </Legend>
          </>
        )}
      </Card>

      {/* Recruiter orders table (manager persona only) */}
      {showRecruiterTable && (
        <HighlightTarget
          ref={registerTarget(SCROLL_TARGETS.WORKFORCE_RECRUITER_TABLE)}
          data-highlighted={
            highlightedId === SCROLL_TARGETS.WORKFORCE_RECRUITER_TABLE ? "true" : undefined
          }
        >
          <Card>
            <TableHeaderRow>
              <Typography variant="subtitle2Medium" color="#1A202C">
                Recruiter orders
              </Typography>
              <Pills>
                <Pill
                  $active={activeTab === "reallocation"}
                  onClick={() => setActiveTab("reallocation")}
                >
                  Reallocation
                  {activeTab === "reallocation" && totalCount ? `(${totalCount})` : ""}
                </Pill>
                <Pill
                  $active={activeTab === "redeployment"}
                  onClick={() => setActiveTab("redeployment")}
                >
                  Redeployment
                  {activeTab === "redeployment" && totalCount ? `(${totalCount})` : ""}
                </Pill>
              </Pills>
            </TableHeaderRow>

            <TableHeaderRow>
              <UdsDropdown
                options={recruiterOptions}
                selected={selectedRecruiterOption}
                idKey="id"
                valueKey="name"
                placeholder="All recruiters"
                onChange={(opt) => {
                  setSelectedRecruiterId(opt?.id || "");
                  setPage(1);
                }}
                dropdownButtonStyle={{
                  paddingLeft: "12px",
                  paddingRight: "12px",
                  paddingTop: "6px",
                  paddingBottom: "6px",
                  background: "white",
                  borderRadius: "6px",
                  outline: "1px #E2E8F0 solid",
                  outlineOffset: "-1px",
                  fontSize: "13px",
                  fontWeight: "500",
                  color: "#1A202C",
                  minWidth: "160px",
                }}
              />
              <SearchBox>
                <Search size={14} color="#94A3B8" />
                <SearchInput
                  placeholder="Search by recruiter name, order, order ID..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                />
              </SearchBox>
            </TableHeaderRow>

            <TableScroll>
              {activeTab === "reallocation" ? (
                <Table>
                  <thead>
                    <tr>
                      <Th>Assigned recruiter</Th>
                      <Th>Reallocation suggestion</Th>
                      <Th>Order</Th>
                      <Th>Client</Th>
                      <Th>Days Open</Th>
                      <Th>Bandwidth change</Th>
                      <Th>Reason</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableLoading ? (
                      <tr>
                        <Td colSpan={7}>Loading…</Td>
                      </tr>
                    ) : tableRows.length ? (
                      tableRows.map((r, idx) => (
                        <tr key={`${r.order_id}-${idx}`}>
                          <Td>
                            <RecruiterCell>
                              <Avatar>{initialsFromName(r.assigned_recruiter_name)}</Avatar>
                              {formatName(r.assigned_recruiter_name)}
                            </RecruiterCell>
                          </Td>
                          <Td>
                            <SuggestionCell>
                              <Repeat size={14} strokeWidth={1.75} />
                              <Avatar>{initialsFromName(r.suggested_recruiter_name)}</Avatar>
                              {formatName(r.suggested_recruiter_name)}
                            </SuggestionCell>
                          </Td>
                          <Td>
                            <div style={{ fontWeight: 500, color: "#303F9F" }}>
                              {r.order_category}
                            </div>
                            <div style={{ fontSize: 11, color: "#94A3B8" }}>{r.order_id}</div>
                          </Td>
                          <Td>{r.client}</Td>
                          <Td>{r.days_open}d</Td>
                          <Td>
                            <BandwidthChangeCell>
                              <BandwidthChip $status={r.current_bandwidth_status}>
                                {r.current_bandwidth_status}
                              </BandwidthChip>
                              <ArrowRight size={12} color="#94A3B8" />
                              <BandwidthChip $status={r.projected_bandwidth_status}>
                                {r.projected_bandwidth_status}
                              </BandwidthChip>
                            </BandwidthChangeCell>
                          </Td>
                          <Td>{r.reason}</Td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <Td colSpan={7}>No reallocation recommendations</Td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              ) : (
                <Table>
                  <thead>
                    <tr>
                      <Th>Assigned recruiter</Th>
                      <Th>Redeployment suggestion</Th>
                      <Th>Candidate</Th>
                      <Th>Remaining days</Th>
                      <Th>Current order</Th>
                      <Th>Suggested order</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableLoading ? (
                      <tr>
                        <Td colSpan={6}>Loading…</Td>
                      </tr>
                    ) : tableRows.length ? (
                      tableRows.map((r, idx) => (
                        <tr key={`${r.candidate_name}-${idx}`}>
                          <Td>
                            <RecruiterCell>
                              <Avatar>{initialsFromName(r.assigned_recruiter_name)}</Avatar>
                              {formatName(r.assigned_recruiter_name)}
                            </RecruiterCell>
                          </Td>
                          <Td>
                            <SuggestionCell>
                              <Repeat size={14} strokeWidth={1.75} />
                              <Avatar>{initialsFromName(r.suggested_recruiter_name)}</Avatar>
                              {formatName(r.suggested_recruiter_name)}
                            </SuggestionCell>
                          </Td>
                          <Td>{formatName(r.candidate_name)}</Td>
                          <Td>{r.remaining_days}d</Td>
                          <Td>
                            <div style={{ fontWeight: 500 }}>{r.current_order_category}</div>
                            <div style={{ fontSize: 11, color: "#94A3B8" }}>
                              {r.current_client_name}
                            </div>
                          </Td>
                          <Td>
                            <div style={{ fontWeight: 500, color: "#303F9F" }}>
                              {r.suggested_order_category}
                            </div>
                            <div style={{ fontSize: 11, color: "#94A3B8" }}>
                              {r.suggested_client_name}
                            </div>
                          </Td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <Td colSpan={6}>No redeployment recommendations</Td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              )}
            </TableScroll>

            <Footer>
              <span>Items per page:</span>
              <Dropdown
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
              >
                {PAGE_SIZE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Dropdown>
              <span>
                {rangeStart}-{rangeEnd} of {totalCount}
              </span>
              <PageBtn disabled={page === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                <ChevronLeft size={14} />
              </PageBtn>
              <PageBtn disabled={!canNext} onClick={() => setPage((p) => p + 1)}>
                <ChevronRight size={14} />
              </PageBtn>
            </Footer>
          </Card>
        </HighlightTarget>
      )}
    </ViewWrapper>
  );
};

export default WorkforcePlanningView;
