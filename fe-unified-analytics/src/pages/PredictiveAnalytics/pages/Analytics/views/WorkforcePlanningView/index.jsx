import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Repeat, Search, Sparkles } from "lucide-react";
import { useShallow } from "zustand/react/shallow";

import { WFP_TABLE_TAB_PARAM, WFP_TABLE_TABS } from "../../../Overview/redirectHelpers";
import { SCROLL_TARGETS } from "../../scrollTargets";
import { useScrollHighlight } from "../../../../../../utils/useScrollHighlight";
import { HighlightTarget } from "../../styles";

import Chart from "../../../../../../components/common/Chart";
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
  CardTitle,
  CardSubtitle,
  CardBody,
  Label,
  SliderRow,
  SliderWrap,
  SliderTrack,
  SliderEnds,
  NumberInput,
  ApplyButton,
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
  TableTitle,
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

const RECRUITER_TYPE_OPTIONS = [
  { value: "active", label: "Active recruiter" },
  { value: "all", label: "All recruiters" },
];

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
      plotLines: stages.slice(0, -1).map((_, i) => ({
        value: i + 1,
        color: "#CBD5E0",
        width: 1,
        zIndex: 15,
      })),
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
}) => {
  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({ globalFilters: state.globalFilters }))
  );

  const clientId = globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
  const personaId = selectedPersona?.id;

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
  const stages = useMemo(() => sortStages(recommendData?.stage_summary || []), [recommendData]);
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
      const cleaned = new URLSearchParams(searchParams);
      cleaned.delete(WFP_TABLE_TAB_PARAM);
      setSearchParams(cleaned, { replace: true });
    }
    wfpTabSeededRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll + pulse the recruiter-orders table when redirected with the matching highlight.
  const { registerTarget, highlightedId } = useScrollHighlight({ ready: showRecruiterTable });

  const [recruiterType, setRecruiterType] = useState(RECRUITER_TYPE_OPTIONS[0].value);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
      filters: globalFilters,
      searchFilter: search,
      pageNumber: page,
      pageSize,
      managerId: personaPayload.manager_id,
      // Recruiter scope from a "Reallocation"/"open recruiter" redirect (seeded via
      // localFilters.recruiterIdFilter → personaPayload.recruiter_id).
      recruiterId: personaPayload.recruiter_id,
    }),
    [globalFilters, search, page, pageSize, personaPayload.manager_id, personaPayload.recruiter_id]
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
    <ViewWrapper>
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
      <InfoBanner>Widget is not affected by date filters</InfoBanner>

      {/* What-if Simulation + Current Funnel State — single combined card (per Figma) */}
      <Card>
        <CardHeader>
          <HeaderIconWrap>
            <Sparkles size={16} />
          </HeaderIconWrap>
          <HeaderText>
            <CardTitle>What-if Simulation</CardTitle>
            <CardSubtitle>
              Experiment with the time it takes to fill the bar to discover ways to enhance your
              hiring process.
            </CardSubtitle>
          </HeaderText>
        </CardHeader>
        <CardBody>
          <Label>Reduce time to fill to</Label>
          <SliderRow>
            <SliderWrap>
              <SliderTrack
                type="range"
                min="0"
                max={sliderMax}
                step="1"
                value={sliderValue}
                onChange={(e) => handleSliderChange(e.target.value)}
              />
              <SliderEnds>
                <span>0</span>
                <span>Current: {avgTimeToFill != null ? Math.round(avgTimeToFill) : "—"}</span>
              </SliderEnds>
            </SliderWrap>
            <NumberInput>
              <input
                type="number"
                step="1"
                value={sliderValue}
                onChange={(e) => handleSliderChange(e.target.value)}
              />
              <span>D</span>
            </NumberInput>
          </SliderRow>
          <ApplyButton onClick={handleApply} disabled={isFunnelLoading || avgTimeToFill == null}>
            Apply change
          </ApplyButton>
        </CardBody>

        <Divider />

        <CardHeader style={{ paddingTop: 0 }}>
          <HeaderText>
            <CardTitle>Current Funnel State</CardTitle>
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
              <TableTitle>Recruiter orders</TableTitle>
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
              <Dropdown value={recruiterType} onChange={(e) => setRecruiterType(e.target.value)}>
                {RECRUITER_TYPE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Dropdown>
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
