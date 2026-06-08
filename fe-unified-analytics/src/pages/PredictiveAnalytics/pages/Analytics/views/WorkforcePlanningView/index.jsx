import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Repeat, Search, Sparkles, AlertTriangle } from "lucide-react";
import { useShallow } from "zustand/react/shallow";
import { Typography } from "@mui/material";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";

import LightTooltip from "../../../../components/LightTooltip";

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
import EmptyStateWithSVG from "../../../../components/EmptyStateWithSVG";
import {
  useFetchWorkforcePlanningRecommendation,
  useFetchPredictiveAnalyticsSuggestionsV2,
} from "../../../../../../api/predictiveAnalytics";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../../../api/common";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../stores/global";
import { getDashboardIdForProduct } from "../../../../../../utils/helpers";
import {
  REALLOCATION_TABLE_CONFIG,
  REDEPLOYMENT_TABLE_CONFIG,
} from "../../apiBuilders/WorkforcePlanningTables";
import { buildRecruiterOptionsFromCatalog } from "../RecruitersView/helpers";
import {
  ViewWrapper,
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
  RestoreButton,
  ActionRow,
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
  ShimmerLine,
  Legend,
  LegendItem,
  LegendDot,
  UnachievableBanner,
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
  ThSub,
  OrderTitle,
  OrderMetaRow,
  CopyIconButton,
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

// Copy-to-clipboard order-id button (mirrors BreakdownTable/ImpactedJobsTable's CopyOrderId).
const CopyOrderId = ({ value }) => {
  const [copied, setCopied] = useState(false);
  if (!value) return null;
  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(String(value)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <LightTooltip title={copied ? "Copied!" : "Copy Order ID"} arrow>
      <CopyIconButton onClick={handleCopy} aria-label="Copy Order ID">
        <ContentCopyOutlinedIcon sx={{ fontSize: 12 }} />
      </CopyIconButton>
    </LightTooltip>
  );
};

// Shimmer skeleton rows for the recruiter-orders table while loading — keeps the table at
// its normal height (one ShimmerLine per cell) instead of collapsing to a "Loading…" line.
const SkeletonRows = ({ rows = 6, cols }) =>
  Array.from({ length: rows }).map((_, r) => (
    <tr key={`sk-${r}`}>
      {Array.from({ length: cols }).map((__, c) => (
        <Td key={`sk-${r}-${c}`}>
          <ShimmerLine $w={c === 0 ? "70%" : "60%"} />
        </Td>
      ))}
    </tr>
  ));

// Order funnel stages by stage_order; Withdrawn (stage_order 99) lands last by design.
const sortStages = (stages = []) =>
  [...stages].sort((a, b) => (a.stage_order ?? 0) - (b.stage_order ?? 0));

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

// Build the areaspline funnel chart options. Renders an Original series and, when
// prediction data is present, a lighter Prediction overlay series.
const GRADIENT_BG = "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)";

// Tooltip HTML at the line/point intersection (mirrors the OrderFunnelAnalysis funnel pattern).
// Default: stage name + ▪ Original {value}. After Apply (showPrediction): adds a gradient-square
// "Prediction" row "+{bump}" in #303F9F + "Candidates needed".
const funnelTooltipHtml = ({ stage, original, bump, showPrediction }) => {
  const orderRow = `
    <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
      <span style="width:10px;height:10px;border-radius:2px;background:${ORIGINAL_COLOR};display:inline-block;"></span>
      <span style="color:#475569;">Original</span>
      <span style="color:#1A202C;font-weight:600;margin-left:auto;">${(original ?? 0).toLocaleString()}</span>
    </div>`;
  const predictionRow =
    showPrediction && (bump ?? 0) > 0
      ? `
    <div style="display:flex;align-items:center;gap:6px;margin-top:6px;">
      <span style="width:10px;height:10px;border-radius:2px;background:${GRADIENT_BG};display:inline-block;"></span>
      <span style="color:#475569;">Prediction</span>
      <span style="color:#303F9F;font-weight:600;margin-left:auto;">+${Math.round(bump).toLocaleString()}</span>
      <span style="color:#94A3B8;">Candidates needed</span>
    </div>`
      : "";
  return `
    <div style="font-family:SF Pro;font-size:12px;min-width:180px;">
      <div style="color:#1A202C;font-weight:600;">${stage || ""}</div>
      ${orderRow}
      ${predictionRow}
    </div>`;
};

const buildFunnelChart = ({ stages, showPrediction }) => {
  // Attach the stage's original count + bump to each Original point so the tooltip
  // (anchored at that point) can render both rows without cross-series lookups.
  const originalData = stages.map((s, i) => ({
    y: s.total_count ?? 0,
    name: s.stage,
    x: i,
    custom: { original: s.total_count ?? 0, bump: s.total_bump_to_hit_target ?? 0 },
  }));
  const series = [
    {
      name: "Original",
      type: "areaspline",
      data: originalData,
      color: ORIGINAL_COLOR,
      // Original owns the tooltip; the marker is the visible anchor dot at the intersection
      // (shown on hover; always-on points would clutter the small funnel).
      marker: { enabled: false, radius: 4, symbol: "circle", states: { hover: { enabled: true } } },
    },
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
      // Prediction is a purely visual overlay — fully non-interactive so the hover marker +
      // tooltip ALWAYS bind to the Original point (the marker was landing on this taller
      // series, floating it above the visible Original band).
      enableMouseTracking: false,
      marker: { enabled: false, states: { hover: { enabled: false } } },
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
    // Tooltip is pinned to the hovered Original point via `positioner` so the readout sits
    // right at the line/area intersection — NOT following the cursor and NOT drifting to the
    // taller Prediction overlay (which previously left the marker floating above the band).
    tooltip: {
      enabled: true,
      useHTML: true,
      outside: true,
      backgroundColor: "#ffffff",
      borderColor: "#E2E8F0",
      borderRadius: 8,
      shadow: true,
      padding: 10,
      hideDelay: 80,
      positioner: function (labelWidth, labelHeight, point) {
        // `point.plotX/plotY` are the hovered Original point's pixel coords inside the plot.
        // Center the box horizontally on the point and place it just above the point; clamp
        // into the chart so edge stages don't overflow.
        const chart = this.chart;
        const x = chart.plotLeft + point.plotX - labelWidth / 2;
        const y = chart.plotTop + point.plotY - labelHeight - 12;
        const clampedX = Math.max(
          chart.plotLeft,
          Math.min(x, chart.plotLeft + chart.plotWidth - labelWidth)
        );
        return { x: clampedX, y: Math.max(0, y) };
      },
      formatter: function () {
        const c = this.point?.options?.custom || {};
        return funnelTooltipHtml({
          stage: this.point?.name || this.key,
          original: c.original ?? this.y,
          bump: c.bump ?? 0,
          showPrediction,
        });
      },
    },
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
      areaspline: {
        lineWidth: 0,
        fillOpacity: 0.85,
        // Don't let the cursor "stick" to the nearest series across the plot — only register a
        // hover when actually over a point, so Original owns the tooltip cleanly.
        stickyTracking: false,
      },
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
  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({ dashboards: state.dashboards }))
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
  // Draft string for the number box so the user can fully CLEAR it while typing (an empty
  // string is allowed transiently). null = "mirror sliderValue"; "" = user cleared the field.
  // Committed to a number on blur (empty → 0).
  const [inputDraft, setInputDraft] = useState(null);

  // Global (advanced-filter bar) + local (metric chip) filters forwarded to /recommendations and
  // the WFP tables. 🟡 BE-contract keys (confirm w/ BE): region / client / cost_center from the
  // advanced bar; fill_probability_label / risk_group_label / time_to_fill_label from the local
  // chips (field names fillProbabilityLabel / riskGroupLabel / timeToFillLabel). Empty values are
  // omitted. NOTE: "Order Purpose" is intentionally NOT a WFP filter (Orders-only chip), so
  // order_purpose is not forwarded here.
  const recommendFilters = useMemo(() => {
    const out = {};
    const setIf = (key, value) => {
      if (value !== undefined && value !== null && value !== "") out[key] = value;
    };
    // Advanced-filter bar (global): keyed by AdvancedFilters field names.
    setIf("region", advancedFiltersMap.region);
    setIf("client", advancedFiltersMap.client);
    setIf("cost_center", advancedFiltersMap.costCenter);
    // Local metric chips.
    setIf("fill_probability_label", localFilters?.fillProbabilityLabel);
    setIf("risk_group_label", localFilters?.riskGroupLabel);
    setIf("time_to_fill_label", localFilters?.timeToFillLabel);
    return out;
  }, [
    advancedFiltersMap,
    localFilters?.fillProbabilityLabel,
    localFilters?.riskGroupLabel,
    localFilters?.timeToFillLabel,
  ]);

  const recommendPayload = useMemo(() => {
    if (!clientId) return null;
    return {
      client_id: clientId,
      target_drop: targetDrop,
      ...personaPayload,
      ...recommendFilters,
    };
  }, [clientId, targetDrop, personaPayload, recommendFilters]);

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
  // BE flags an impossible target (TTF too low for the current funnel) via is_achievable=false.
  // In that case we show the DEFAULT/current funnel (no prediction overlay) plus a guidance
  // message instead of a bumped prediction. 🟡 BE-contract key: is_achievable.
  const isTargetUnachievable = targetDrop > 0 && recommendData?.is_achievable === false;
  const showPrediction =
    !isTargetUnachievable &&
    targetDrop > 0 &&
    stages.some((s) => (s.total_bump_to_hit_target ?? 0) > 0);

  // Seed the slider to the current avg time-to-fill the first time it arrives.
  useEffect(() => {
    if (avgTimeToFill != null && !sliderTouched) {
      setSliderValue(Math.round(avgTimeToFill));
    }
  }, [avgTimeToFill, sliderTouched]);

  const sliderMax = Math.max(1, Math.round(avgTimeToFill ?? 100));

  const handleSliderChange = (val) => {
    setSliderTouched(true);
    setInputDraft(null); // slider drives the number box again
    // Keep whole numbers only — guards against fractional input typed into the box.
    setSliderValue(Math.min(Math.floor(Number(val) || 0), sliderMax));
  };

  // Number box: integer-only, but allow a transient EMPTY value so backspace can clear it
  // (the old "empty → 0" forced a stuck 0). The draft holds the raw string; sliderValue tracks
  // any valid digits as the user types.
  const handleNumberInputChange = (rawValue) => {
    const intOnly = rawValue.replace(/[^\d]/g, "");
    setSliderTouched(true);
    setInputDraft(intOnly); // may be "" while clearing
    if (intOnly !== "") {
      setSliderValue(Math.min(Number(intOnly), sliderMax));
    }
  };

  // On blur, commit an empty box to 0 and re-sync the display to sliderValue.
  const handleNumberInputBlur = () => {
    if (inputDraft === "") setSliderValue(0);
    setInputDraft(null);
  };

  // What the number box shows: the draft while editing, else the live sliderValue.
  const inputDisplayValue = inputDraft === null ? sliderValue : inputDraft;

  const handleApply = () => {
    if (avgTimeToFill == null) return;
    // Compute the drop from the rounded current value (the "Current: N" shown on the
    // slider) so target_drop is always a whole number, matching the integer slider.
    const drop = Math.max(0, Math.round(avgTimeToFill) - sliderValue);
    setTargetDrop(drop);
  };

  // Restore the default (pre-apply) state: clear the what-if target so the funnel drops
  // the prediction overlay, and re-seed the slider to the current avg time-to-fill.
  const handleRestoreDefault = () => {
    setTargetDrop(0);
    setSliderTouched(false);
    setInputDraft(null);
    if (avgTimeToFill != null) setSliderValue(Math.round(avgTimeToFill));
  };

  // Show "Restore to default" only after a what-if change has been applied.
  const hasAppliedChange = targetDrop > 0;

  const chartOptions = useMemo(
    () => buildFunnelChart({ stages, showPrediction }),
    [stages, showPrediction]
  );

  // --- Manager Recruiter-orders table -----------------------------------------------
  const showRecruiterTable = selectedPersonaType === "manager";

  // Recruiter dropdown options scoped to the SELECTED manager — sourced from the
  // filter-value-catalog (same widget the Overview Manager Hiring-Funnel secondary dropdown
  // uses), NOT the full `recruiters` prop. The catalog ships recruiter EMAILS under
  // "Recruiter Values"; we map each email → its recruiter id via the `recruiters` prop and use
  // that id as the option value (the table's `recruiterId` filter expects the recruiter id, same
  // as the redirect-seed `personaPayload.recruiter_id` path). Emails with no id match are dropped.
  const { data: { data: { main: wfpWidgetList = [], managerDashboard = [] } = {} } = {} } =
    useFetchWidgetsForDashboard({
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
      dashboardId: getDashboardIdForProduct({
        dashboards,
        filters: globalFilters,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
      }),
    });

  const filterCatalogWidgetId = useMemo(() => {
    const all = [...wfpWidgetList, ...managerDashboard];
    return all?.find((w) => w.widgetId?.startsWith("predictive_analytics_filter_value_catalog"))
      ?.widgetId;
  }, [wfpWidgetList, managerDashboard]);

  const filterCatalogPayload = useMemo(() => {
    if (!filterCatalogWidgetId || !clientId) return null;
    return {
      filters: {
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: clientId,
        // Scope to the selected manager so only that manager's recruiters come back.
        ...(personaPayload.manager_id
          ? { [GLOBAL_FILTER_KEYS.MANAGER_ID]: personaPayload.manager_id }
          : {}),
      },
    };
  }, [filterCatalogWidgetId, clientId, globalFilters, personaPayload.manager_id]);

  const { data: { data: filterCatalog = {} } = {} } = useFetchPredictiveAnalyticsSuggestionsV2(
    filterCatalogPayload,
    { widgetId: filterCatalogWidgetId }
  );

  // Recruiter dropdown options from the filter_value_catalog "Recruiter Values" (emails) mapped to
  // the persona recruiter list. Shared with the Orders "+ Add filters" Recruiter filter — single
  // source of truth in RecruitersView/helpers (buildRecruiterOptionsFromCatalog).
  const managerRecruiterOptions = useMemo(
    () => buildRecruiterOptionsFromCatalog(filterCatalog, recruiters),
    [filterCatalog, recruiters]
  );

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

  // Recruiter dropdown options: "All recruiters" default + ONLY the selected manager's
  // recruiters (from the filter-value-catalog above), not every recruiter in the client.
  const recruiterOptions = useMemo(
    () => [{ id: "", name: "All recruiters" }, ...managerRecruiterOptions],
    [managerRecruiterOptions]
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
      // Same global (advanced bar) + local (metric chip) filters as the funnel /recommendations
      // payload so the reallocation/redeployment tables stay scoped to the active filters.
      filters: { ...globalFilters, ...advancedFiltersMap, ...recommendFilters },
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
      recommendFilters,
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
            recruiters={managerRecruiterOptions?.length ? managerRecruiterOptions : recruiters}
            onFilterChange={handleFilterChange}
          />
          <LocalFilterChips
            sections={filterSections}
            value={localFilters || {}}
            suggestions={suggestions}
            managers={managers}
            recruiters={managerRecruiterOptions?.length ? managerRecruiterOptions : recruiters}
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
                min="0"
                value={inputDisplayValue}
                // Integer-only; backspace can fully clear the box (draft holds "" transiently).
                onChange={(e) => handleNumberInputChange(e.target.value)}
                onBlur={handleNumberInputBlur}
                onKeyDown={(e) => {
                  // Block decimal/exponent keys outright (number inputs otherwise allow them).
                  if ([".", ",", "e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                }}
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
          <ActionRow>
            <ApplyButton
              onClick={handleApply}
              // Disable when there's nothing to apply: no data, still loading, or the target is
              // 0 / empty (a 0-day target is not a valid what-if).
              disabled={
                isFunnelLoading || avgTimeToFill == null || sliderValue === 0 || inputDraft === ""
              }
            >
              Apply change
            </ApplyButton>
            {hasAppliedChange && (
              <RestoreButton onClick={handleRestoreDefault} disabled={isFunnelLoading}>
                Restore to default
              </RestoreButton>
            )}
          </ActionRow>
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
        ) : !stages.length ? (
          <FunnelChartHolder>
            <EmptyStateWithSVG />
          </FunnelChartHolder>
        ) : (
          <>
            {isTargetUnachievable && (
              <UnachievableBanner>
                <AlertTriangle size={16} color="#E35141" style={{ flexShrink: 0, marginTop: 1 }} />
                <span>
                  <strong>Target not achievable:</strong> This time-to-fill target is too low for
                  the current hiring funnel. Try increasing the number of days.
                </span>
              </UnachievableBanner>
            )}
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
                  placeholder={
                    activeTab === "redeployment"
                      ? "Search by assigned recruiter, current order etc ..."
                      : "Search by recruiter name, order, order ID..."
                  }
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
                      <Th>
                        Order
                        <ThSub>Order category • Order ID</ThSub>
                      </Th>
                      <Th>Client</Th>
                      <Th>Days Open</Th>
                      <Th>Predicted impact</Th>
                      <Th>Reason</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableLoading ? (
                      <SkeletonRows rows={Math.min(pageSize, 6)} cols={7} />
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
                            <LightTooltip title={r.order_title || ""} arrow>
                              <OrderTitle>{r.order_title || "—"}</OrderTitle>
                            </LightTooltip>
                            <OrderMetaRow>
                              <span>
                                {r.order_category}
                                {r.order_category && r.order_id ? " • " : ""}
                                {r.order_id}
                              </span>
                              <CopyOrderId value={r.order_id} />
                            </OrderMetaRow>
                          </Td>
                          <Td>{r.client}</Td>
                          <Td>{r.days_open}d</Td>
                          <Td>{r.predicted_impact ?? "—"}</Td>
                          <Td>{r.reason}</Td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <Td colSpan={7}>
                          <EmptyStateWithSVG />
                        </Td>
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
                      <Th>
                        Current role
                        <ThSub>Order category • Client name</ThSub>
                      </Th>
                      <Th>
                        Suggested role
                        <ThSub>Order category • Client name</ThSub>
                      </Th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableLoading ? (
                      <SkeletonRows rows={Math.min(pageSize, 6)} cols={6} />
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
                            <LightTooltip title={r.current_order_title || ""} arrow>
                              <OrderTitle>{r.current_order_title || "—"}</OrderTitle>
                            </LightTooltip>
                            <OrderMetaRow>
                              <span>
                                {r.current_order_category}
                                {r.current_order_category && r.current_client_name ? " • " : ""}
                                {r.current_client_name}
                              </span>
                            </OrderMetaRow>
                          </Td>
                          <Td>
                            <LightTooltip title={r.suggested_order_title || ""} arrow>
                              <OrderTitle>{r.suggested_order_title || "—"}</OrderTitle>
                            </LightTooltip>
                            <OrderMetaRow>
                              <span>
                                {r.suggested_order_category}
                                {r.suggested_order_category && r.suggested_client_name ? " • " : ""}
                                {r.suggested_client_name}
                              </span>
                            </OrderMetaRow>
                          </Td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <Td colSpan={6}>
                          <EmptyStateWithSVG />
                        </Td>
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
