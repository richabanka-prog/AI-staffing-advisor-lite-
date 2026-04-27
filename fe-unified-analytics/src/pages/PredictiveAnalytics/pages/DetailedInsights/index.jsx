import React, { useMemo, useState, useRef, useCallback, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  DetailedInsightsContainer,
  Header,
  BackContainer,
  BackText,
  Body,
  EmptyContainer,
  ImmediateFix,
  OrderHighlightsWrapper,
  OrderHighlightsOuter,
  OrderHighlightsContainer,
  AssignedToContainer,
  AssignedToSection,
  AssignedToSplitContainer,
  AssignedToLeftPanel,
  AssignedToRightPanel,
  MetricWithSparkline,
  SparklineWrapper,
  ReallocationChipList,
  MetricBenchmark,
} from "./styles";
import { Target, Calendar, MousePointerClick, ArrowRight } from "lucide-react";

import Icon from "../../../../components/common/Icon";
import ImpactedJobs from "../../../../widgets/PredictiveAnalytics/detailedInsights/ImpactedJobsTable";
import Overview from "./Overview";

import { INSIGHT_TAG_MAP, FILL_PROBABILITY_LABEL_MAP, RISK_LABEL_MAP } from "../../constants";
import {
  buildPayload,
  getDetailedInsightsTableWidgetId,
  getDetailedInsightsTableReportsWidgetId,
  getFunnelBottleneckWidgetId,
  getRecruiterHiringFunnelWidgetId,
  getRecruiterPerformanceOverviewWidgetId,
  getTimeProbabilityTrendWidgetId,
  getReallocationRecommendationsWidgetId,
  RECRUITER_HIRING_FUNNEL_CONFIG,
} from "./helpers";
import {
  buildPayload as buildRecruiterHiringFunnelPayload,
  buildQueryKey as buildRecruiterHiringFunnelQueryKey,
} from "../Overview/apiBuilders/RecruiterBuilder/HiringFunnel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";
import Loader from "../../../../components/common/Loader";
import WidgetLoader from "../../../../components/common/WidgetLoader";
import Mixpanel from "../../../../services/MixPanel";
import { Box, Button, Collapse, Divider, Skeleton, Tooltip, Typography } from "@mui/material";
import {
  FocusAreaItem,
  FocusAreasList,
  TagWithIcon,
  BandwidthChip,
  OrdersAffected,
  OrdersText,
  ProgressBar,
  ProgressFill,
} from "../InsightsRecommendations/styles";
import { TAG_ICON_MAP } from "../InsightsRecommendations/InsightsCard";
import Avatar from "@mui/material/Avatar";
import OrderFunnelAnalysis from "../../../../widgets/PredictiveAnalytics/detailedInsights/OrderFunnelAnalysis";
import PriorityChip from "../InsightsRecommendations/components/PriorityChip";
import EmptyStateWithSVG from "../../components/EmptyStateWithSVG";
import PredictedImpactIcon from "../../components/PredictedImpactIcon";
import LightTooltip from "../../components/LightTooltip";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { useFetchPredictiveAnalyticsSuggestionsV2 } from "../../../../api/predictiveAnalytics";
import { getDashboardIdForProduct } from "../../../../utils/helpers";
import WhyHappenedSection from "./WhyHappened";
import Chart from "../../../../components/common/Chart";
import { parseTrendStatList } from "../../../../widgets/PredictiveAnalytics/StatListWidgetPredAnalysis/TimeProbabilityWidget/trendHelpers";
import { CONFIG as TIME_PROBABILITY_CONFIG } from "../Overview/apiBuilders/TimeProbability";
import MagicAiIcon from "../../components/MagicAiIcon";
const ICON_MAP = {
  Critical: "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  Proactive: "proactive",
};

// Helper to get initials from a name
const getInitials = (name) => {
  if (!name) return "";
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const formatNameFromEmail = (email) => {
  if (!email) return "";
  const namePart = email.split("@")[0].replace(/[._]/g, " ");
  return namePart
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// Helper to safely parse JSON that may contain NaN, single quotes (Python-style), or double-escaped quotes
const safeJsonParse = (jsonString, fallback = []) => {
  if (!jsonString || typeof jsonString !== "string") {
    return fallback;
  }
  try {
    // Sanitize NaN before first parse (NaN is not valid JSON; API may send it for missing numbers)
    const sanitized = jsonString.replace(/:\s*NaN\b/g, ": null");
    return JSON.parse(sanitized);
  } catch {
    try {
      let sanitized = jsonString;
      sanitized = sanitized.replace(/:\s*NaN\b/g, ": null");
      if (sanitized.includes('""')) {
        sanitized = sanitized.replace(/""/g, '"');
      }
      // Python-style single quotes: arrays ['a','b'] or objects {'key': 'val'}
      if ((sanitized.startsWith("[") || sanitized.startsWith("{")) && sanitized.includes("'")) {
        sanitized = sanitized.replace(/'/g, '"');
      }
      return JSON.parse(sanitized);
    } catch {
      return fallback;
    }
  }
};

const ORDER_DETAIL_FIELDS = [
  {
    key: "Cost Center",
    label: "Cost Center",
    orderDetailsKey: "cost_center",
    tableKey: "Cost Center",
  },
  { key: "Region", label: "Region", orderDetailsKey: "job_region", tableKey: "Region" },
  { key: "Branch", label: "Branch", orderDetailsKey: "branch", tableKey: "Branch" },
  {
    key: "Order Location",
    label: "Location",
    orderDetailsResolver: (od) => [od?.job_city, od?.job_state].filter(Boolean).join(", ") || null,
    tableKey: "Order Location",
  },
  { key: "Days Open", label: "Days open", orderDetailsKey: "days_open", tableKey: "Days Open" },
];

const DetailedInsights = ({
  data,
  onClose,
  personaType = "ta_lead",
  selectedPersona,
  onOrderClick,
  isRedirectedFromTable = false,
  isNoInsight = false,
  rowData,
  source,
}) => {
  const [searchedTableText, setSearchedTableText] = useState("");
  const [shouldScrollToTable, setShouldScrollToTable] = useState(false);
  const [orderDetailsExpanded, setOrderDetailsExpanded] = useState(false);
  const [isOrderIdCopied, setIsOrderIdCopied] = useState(false);
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const tableRef = useRef(null);

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    }))
  );

  const {
    data: {
      data: {
        main: mainWidgets = [],
        nestedDashboard: widgetList = [],
        managerDashboard = [],
        recruiterDashboard = [],
      } = {},
    } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  const filterCatalogWidgetId = useMemo(() => {
    const allWidgets = [...mainWidgets, ...managerDashboard, ...recruiterDashboard];
    return allWidgets?.find((w) =>
      w.widgetId?.startsWith("predictive_analytics_filter_value_catalog")
    )?.widgetId;
  }, [mainWidgets, managerDashboard, recruiterDashboard]);

  const filterCatalogPayload = useMemo(() => {
    if (!filterCatalogWidgetId || !globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return null;
    return {
      filters: {
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
      },
    };
  }, [filterCatalogWidgetId, globalFilters]);

  const { data: { data: filterCatalog = {} } = {} } = useFetchPredictiveAnalyticsSuggestionsV2(
    filterCatalogPayload,
    { widgetId: filterCatalogWidgetId }
  );

  const insightsIssueOptions = useMemo(() => {
    const raw = filterCatalog?.data?.[0]?.insights_table_issues;
    if (!raw) return [];
    try {
      const issues = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (!Array.isArray(issues)) return [];
      return issues.map((str) => ({ key: str, label: str }));
    } catch {
      return [];
    }
  }, [filterCatalog]);

  const tablePayload = isNoInsight
    ? {
        queryKey: ["table-disabled"],
        payload: null,
        apiIdentifier: "disabled",
        enabled: false,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      }
    : buildPayload({
        widgetId: getDetailedInsightsTableWidgetId(widgetList),
        filters: {
          insightId: data.ID,
          orderParam: "all^_orders",
          [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
          [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
          [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
          [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: globalFilters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
        },
      });
  const {
    data: { data: { data: table = [] } = {} } = {},
    isPending: isDetailedInsightsTablePending,
  } = useFetchWidgetData(tablePayload);
  const isDetailedInsightsTableLoading = isNoInsight ? false : isDetailedInsightsTablePending;

  // Funnel data API call for recruiter view (OrderFunnelAnalysis)
  const funnelPayloadFilters = useMemo(
    () => ({
      insightId: data.ID,
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
    }),
    [
      data.ID,
      globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
    ]
  );

  const funnelPayload = isNoInsight
    ? {
        queryKey: ["funnel-disabled"],
        payload: null,
        apiIdentifier: "disabled",
        enabled: false,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      }
    : buildPayload({
        widgetId: getFunnelBottleneckWidgetId(widgetList),
        filters: funnelPayloadFilters,
      });
  const {
    data: { data: { data: funnelData = [] } = {} } = {},
    isLoading: isFunnelDataLoading,
    isFetching: isFunnelDataFetching,
  } = useFetchWidgetData(funnelPayload);

  const isFunnelLoading = (isFunnelDataLoading || isFunnelDataFetching) && !funnelData?.length;
  const tag = data.tag;
  const clientOrderMap = safeJsonParse(data["Client Order Map"], {});
  const costCenterOrderMap = safeJsonParse(data["Cost Center Order Map"], {});
  const jobCategoriesAffected = safeJsonParse(data["Job Categories Affeted"], {});
  const whatHappened = data["What Happened"];
  const whyHappened = safeJsonParse(data["Why Happened"], []);
  const whyHappenedV2 = safeJsonParse(data?.why_happened_v2, []);
  const orders = safeJsonParse(data["Order Ids"], []);
  const totalOrders = data?.["Total Orders"];
  const firstOrderId = orders?.[0];
  const orderDetails = safeJsonParse(data?.order_details, {});
  const reallocationCandidates = useMemo(() => {
    const candidates = data?.reallocation_candidates || data?.to_recruiters;
    if (typeof candidates === "string") return safeJsonParse(candidates, []);
    return Array.isArray(candidates) ? candidates : [];
  }, [data]);
  const predictedImpactText = data?.predicted_impact_text || data?.reallocation_impact;
  const detailedInsightsContainerRef = useRef(null);

  // Recruiter hiring funnel API (overview widget with single orderId) – used when recruiter and firstOrderId exist
  const recruiterHiringFunnelApi = useMemo(() => {
    const widgetId = getRecruiterHiringFunnelWidgetId(recruiterDashboard);
    if (personaType !== "recruiter" || !widgetId) {
      return {
        queryKey: ["recruiter-hiring-funnel-disabled"],
        payload: null,
        apiIdentifier: widgetId || "disabled",
        enabled: false,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      };
    }
    const filters = {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      ...(!isRedirectedFromTable && selectedPersona?.id ? { recruiterId: selectedPersona.id } : {}),
    };
    const payloadResult = buildRecruiterHiringFunnelPayload({
      filters,
      orderId: firstOrderId,
    });
    return {
      queryKey: buildRecruiterHiringFunnelQueryKey({
        filters,
        orderId: firstOrderId,
      }),
      payload: payloadResult,
      apiIdentifier: widgetId,
      enabled: firstOrderId != null && firstOrderId !== "",
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    };
  }, [personaType, widgetList, firstOrderId, globalFilters, selectedPersona?.id]);

  const {
    data: recruiterHiringFunnelResponse,
    isLoading: isRecruiterHiringFunnelLoading,
    isFetching: isRecruiterHiringFunnelFetching,
  } = useFetchWidgetData(recruiterHiringFunnelApi);

  const recruiterHiringFunnelData = recruiterHiringFunnelResponse?.data?.data ?? [];
  const isRecruiterHiringFunnelLoadingState =
    (isRecruiterHiringFunnelLoading || isRecruiterHiringFunnelFetching) &&
    !recruiterHiringFunnelData?.length;
  const showRecruiterHiringFunnel =
    personaType === "recruiter" &&
    firstOrderId != null &&
    firstOrderId !== "" &&
    recruiterHiringFunnelData?.length > 0;

  // ── AssignedTo widget: Performance Overview API ──
  const assignedRecruiterId = selectedPersona?.id || data?.user_id;
  const assignedRecruiterEmail = isNoInsight ? rowData?.["Recruiter"] : data?.["Recruiter"];

  const performanceOverviewApi = useMemo(() => {
    const widgetId = getRecruiterPerformanceOverviewWidgetId(widgetList);
    if (personaType !== "recruiter" || !isRedirectedFromTable || !widgetId) {
      return {
        queryKey: ["perf-overview-disabled"],
        payload: null,
        apiIdentifier: widgetId || "disabled",
        enabled: false,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      };
    }
    const recruiterFilter = isNoInsight
      ? assignedRecruiterEmail
        ? { recruiterEmail: assignedRecruiterEmail }
        : {}
      : data?.user_id
        ? { recruiterId: data.user_id }
        : {};
    const isEnabled = isNoInsight ? !!assignedRecruiterEmail : !!data?.user_id;
    const filters = {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      ...recruiterFilter,
    };
    return {
      queryKey: [widgetId, filters],
      payload: { filters },
      apiIdentifier: widgetId,
      enabled: isEnabled,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    };
  }, [
    personaType,
    isRedirectedFromTable,
    widgetList,
    globalFilters,
    isNoInsight,
    assignedRecruiterEmail,
    data?.user_id,
  ]);

  const { data: perfOverviewResponse, isLoading: isPerfOverviewLoading } =
    useFetchWidgetData(performanceOverviewApi);
  const perfOverviewData = perfOverviewResponse?.data?.data?.[0];

  const assignedRecruiter = useMemo(() => {
    // Map all fields from Performance Overview API, fallback to insight data
    const name = perfOverviewData?.recruiter_name || data?.recruiter_name || "N/A";
    const email = perfOverviewData?.recruiter_email || data?.["Recruiter"] || "N/A";
    const rawBandwidth = perfOverviewData?.bandwidth_status || data?.recruiter_bandwidth;
    const bandwidth = rawBandwidth
      ? rawBandwidth.charAt(0).toUpperCase() + rawBandwidth.slice(1).toLowerCase()
      : null;
    const avgTtf = perfOverviewData?.["Avg Time to Fill"] ?? null;
    const benchmarkTtf = perfOverviewData?.["Company Avg Time to Fill"] ?? null;
    const fillProb = perfOverviewData?.["Fill Probability"] ?? null;
    const benchmarkFillProb = perfOverviewData?.["Company Fill Probability"] ?? null;
    const avgRiskScore = perfOverviewData?.["Avg Risk Score"] ?? null;
    const benchmarkRiskScore = perfOverviewData?.["Company Avg Risk Score"] ?? null;
    return {
      name,
      email,
      bandwidth,
      avgTtf,
      benchmarkTtf,
      fillProb,
      benchmarkFillProb,
      avgRiskScore,
      benchmarkRiskScore,
    };
  }, [data, perfOverviewData]);

  // ── AssignedTo widget: Time & Probability Trend API (sparkline graphs) ──
  const timeProbabilityApi = useMemo(() => {
    const widgetId = getTimeProbabilityTrendWidgetId(widgetList);
    if (personaType !== "recruiter" || !isRedirectedFromTable || !widgetId) {
      return {
        queryKey: ["time-prob-disabled"],
        payload: null,
        apiIdentifier: widgetId || "disabled",
        enabled: false,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      };
    }
    const filters = {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      ...(assignedRecruiterId
        ? { recruiterId: assignedRecruiterId }
        : assignedRecruiterEmail
          ? { recruiterEmail: assignedRecruiterEmail }
          : {}),
    };
    const isEnabled = !!(assignedRecruiterId || assignedRecruiterEmail);
    return {
      queryKey: [widgetId, filters],
      payload: { filters },
      apiIdentifier: widgetId,
      enabled: isEnabled,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    };
  }, [
    personaType,
    isRedirectedFromTable,
    widgetList,
    globalFilters,
    assignedRecruiterId,
    assignedRecruiterEmail,
  ]);

  const { data: timeProbResponse, isLoading: isTimeProbLoading } =
    useFetchWidgetData(timeProbabilityApi);
  const timeProbData = timeProbResponse?.data?.data ?? [];

  // Parse trend data into sparkline chart options
  const trendMetrics = useMemo(() => {
    if (!timeProbData?.length) return [];
    return parseTrendStatList({ data: timeProbData, config: TIME_PROBABILITY_CONFIG });
  }, [timeProbData]);

  const ttfChartOptions = useMemo(() => {
    const opts = trendMetrics?.[0]?.chartOptions;
    if (!opts) return null;
    return { ...opts, chart: { ...opts.chart, height: 60 } };
  }, [trendMetrics]);

  const fillProbChartOptions = useMemo(() => {
    const opts = trendMetrics?.[1]?.chartOptions;
    if (!opts) return null;
    return { ...opts, chart: { ...opts.chart, height: 60 } };
  }, [trendMetrics]);

  // ── AssignedTo widget: Reallocation Recommendations API ──
  const reallocationApi = useMemo(() => {
    const widgetId = getReallocationRecommendationsWidgetId(widgetList);
    if (personaType !== "recruiter" || !isRedirectedFromTable || !widgetId) {
      return {
        queryKey: ["reallocation-disabled"],
        payload: null,
        apiIdentifier: widgetId || "disabled",
        enabled: false,
        productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
      };
    }
    const filters = {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      orderId: firstOrderId,
    };
    return {
      queryKey: [widgetId, filters],
      payload: { filters },
      apiIdentifier: widgetId,
      enabled: firstOrderId != null && firstOrderId !== "",
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    };
  }, [personaType, isRedirectedFromTable, widgetList, globalFilters, firstOrderId]);

  const { data: reallocationResponse, isLoading: isReallocationLoading } =
    useFetchWidgetData(reallocationApi);
  const reallocationApiData = reallocationResponse?.data?.data ?? [];

  // Parse reallocation recommendations from API
  const reallocationRecommendations = useMemo(() => {
    try {
      if (!reallocationApiData?.length) return [];
      const firstItem = reallocationApiData[0];
      let parsedData;
      if (typeof firstItem === "string") {
        parsedData = JSON.parse(firstItem);
      } else if (firstItem?.["Reallocation Recommendations"]) {
        parsedData = JSON.parse(firstItem["Reallocation Recommendations"]);
      } else if (firstItem?.type && firstItem?.from_recruiter) {
        parsedData = reallocationApiData;
      } else {
        return [];
      }
      return parsedData.map((item) => ({
        to_recruiters: Array.isArray(item.to_recruiters) ? item.to_recruiters : [],
        reason: item.reason || "",
        expected_improvement: item.expected_improvement || "",
      }));
    } catch {
      return [];
    }
  }, [reallocationApiData]);

  const hasReallocationData = reallocationRecommendations?.length > 0;
  const isAssignedToLoading = isPerfOverviewLoading || isTimeProbLoading || isReallocationLoading;

  // Compute order highlights from hiring funnel data — find stages with highest dropoff
  const orderHighlightsFromFunnel = useMemo(() => {
    if (!recruiterHiringFunnelData?.length) return null;
    const sorted = [...recruiterHiringFunnelData]
      .filter((row) => row["Funnel Stage"] !== "Withdrawn")
      .sort((a, b) => (a["Sort By"] ?? 0) - (b["Sort By"] ?? 0));

    // Get stages with valid positive dropoff
    const stagesWithDrop = sorted
      .filter((row) => {
        const drop = row["Original Drop From Prev State"];
        return drop != null && typeof drop === "number" && drop > 0;
      })
      .sort((a, b) => b["Original Drop From Prev State"] - a["Original Drop From Prev State"]);

    if (!stagesWithDrop.length) return null;

    // Take top 2 stages with highest dropoff
    const topStages = stagesWithDrop.slice(0, 2);
    const stageNames = topStages.map((s) => s["Funnel Stage"]);

    if (stageNames.length === 1) {
      return {
        stages: stageNames,
        text: `Candidates on ${stageNames[0]} stage has highest dropouts, needs immediate attention`,
      };
    }
    return {
      stages: stageNames,
      text: `Candidates on ${stageNames[0]} and ${stageNames[1]} stage has highest dropouts, needs immediate attention`,
    };
  }, [recruiterHiringFunnelData]);

  // Handle recommendations - could be array (Recommendations) or JSON string (actions)
  const recommendations = useMemo(() => {
    if (Array.isArray(data?.Recommendations)) {
      return data.Recommendations;
    }
    if (Array.isArray(data?.actions)) {
      return data.actions;
    }
    if (typeof data?.actions === "string") {
      return safeJsonParse(data.actions, []);
    }
    return [];
  }, [data?.Recommendations, data?.actions]);

  // Handle expected_outcome - could be array or JSON string
  const expectedOutcome = useMemo(() => {
    if (Array.isArray(data?.expected_outcome)) {
      return data.expected_outcome;
    }
    if (typeof data?.expected_outcome === "string") {
      return safeJsonParse(data.expected_outcome, []);
    }
    return [];
  }, [data?.expected_outcome]);

  // Handle focus_areas - could be array or JSON string
  const focusAreas = useMemo(() => {
    if (Array.isArray(data?.focus_areas)) {
      return data.focus_areas;
    }
    if (typeof data?.focus_areas === "string") {
      return safeJsonParse(data.focus_areas, []);
    }
    return [];
  }, [data?.focus_areas]);

  const firstTableRow = useMemo(
    () => (Array.isArray(table) && table.length > 0 ? table[0] : null),
    [table]
  );

  const recruiterSummaryMetrics = useMemo(() => {
    const RISK_API_TO_LABEL = {
      VERY_HIGH_RISK: "Very high risk",
      HIGH_RISK: "High risk",
      MEDIUM_RISK: "Medium risk",
      LOW_RISK: "Low risk",
      VERY_LOW_RISK: "Very low risk",
    };

    const hasOrderDetails = orderDetails && Object.keys(orderDetails).length > 0;

    if (!hasOrderDetails && !firstTableRow) return null;

    const fillProb = hasOrderDetails
      ? orderDetails.fill_probability
      : firstTableRow?.["Fill Probability"];
    const fillProbPct = fillProb != null ? parseFloat((Number(fillProb) * 100).toFixed(1)) : null;

    const fillProbLabel = firstTableRow?.["Fill Probability Label"] ?? null;
    const fillProbColor = fillProbLabel
      ? (Object.values(FILL_PROBABILITY_LABEL_MAP).find((item) => item?.label === fillProbLabel)
          ?.color ?? "#E2E8F0")
      : "#E2E8F0";

    const rawTimeToFill = hasOrderDetails
      ? orderDetails.ttf
      : firstTableRow?.["Average Time to Fill(in days)"];
    const timeToFill =
      rawTimeToFill != null && rawTimeToFill !== ""
        ? Math.round(Number(rawTimeToFill))
        : rawTimeToFill;

    const riskLabel = hasOrderDetails
      ? (RISK_API_TO_LABEL[orderDetails.risk] ?? orderDetails.risk)
      : firstTableRow?.["Risk Group Label"];
    const riskEntry =
      riskLabel &&
      (RISK_LABEL_MAP[riskLabel] ??
        Object.values(RISK_LABEL_MAP).find(
          (r) => r?.label?.toLowerCase() === String(riskLabel).toLowerCase()
        ));
    const riskStyle = riskEntry ?? { bgColor: "#E2E8F0", color: "#718096" };

    return {
      fillProbPct,
      fillProbLabel,
      fillProbColor,
      timeToFill,
      riskLabel,
      riskStyle,
    };
  }, [orderDetails, firstTableRow]);

  const entityAffected = (() => {
    const entity = data.Category;
    if (entity === "client") {
      return `${Object.keys(costCenterOrderMap).length} active cost centers affected`;
    } else {
      return `${Object.keys(clientOrderMap).length} clients affected`;
    }
  })();

  // Single handler for search text changes
  const handleSearchTableTextChange = useCallback((searchText) => {
    setSearchedTableText(searchText);
  }, []);

  useEffect(() => {
    if (shouldScrollToTable && tableRef.current) {
      detailedInsightsContainerRef.current.scrollTo({
        top: tableRef.current.offsetTop - detailedInsightsContainerRef.current.offsetTop,
        behavior: "smooth",
      });
      setShouldScrollToTable(false);
    }
  }, [shouldScrollToTable]);

  useEffect(() => {
    try {
      const insightTag = data.tag;
      if (!!insightTag) {
        Mixpanel.trackEvent("PA Insight Opened", {
          "Insight Type": insightTag,
        });
      }
    } catch (error) {
      console.error("Error in parsing tag", error);
    }
  }, [JSON.stringify(data)]);

  const copyOrderId = useCallback(() => {
    const idToCopy = String(firstOrderId ?? orderDetails?.job_id ?? data.ID ?? "");
    if (idToCopy && navigator.clipboard?.writeText) {
      setIsOrderIdCopied(true);
      navigator.clipboard.writeText(idToCopy);
      setTimeout(() => {
        setIsOrderIdCopied(false);
      }, 3000);
    }
  }, [firstOrderId, orderDetails?.job_id, data.ID]);
  return (
    <DetailedInsightsContainer ref={detailedInsightsContainerRef}>
      <Header>
        <BackContainer onClick={onClose}>
          <Icon name="arrow-circle-left" height="20" width="20" />
          <BackText>
            {source === "analytics" ? "Back to Analytics" : "Back to insights list"}
          </BackText>
        </BackContainer>
        {/* Manager View Header */}
        {personaType === "manager" && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 32px 16px 16px",
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              border: "1px solid #E2E8F0",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: "24px" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Avatar
                      sx={{
                        backgroundColor: "primary.lighter",
                        height: "32px",
                        width: "32px",
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      <Typography variant="body2Medium" color="primary.main">
                        {getInitials(data.Entity)}
                      </Typography>
                    </Avatar>
                    <Typography
                      sx={{
                        color: "#1A202C",
                        fontSize: "16px",
                        fontWeight: 600,
                        lineHeight: "24px",
                      }}
                    >
                      {data.Category == "recruiter" ? data.recruiter_name : data.Entity}
                    </Typography>
                  </Box>
                  <BandwidthChip type={data.recruiter_bandwidth}>
                    <Typography variant="body2Medium">{data.recruiter_bandwidth}</Typography>
                  </BandwidthChip>
                  <PriorityChip insightPriority={data.Priority} />
                </Box>
                <Typography
                  sx={{
                    color: "#718096",
                    fontSize: "14px",
                    fontWeight: 400,
                    lineHeight: "20px",
                  }}
                >
                  {data.Title}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <TagWithIcon>
                  {TAG_ICON_MAP[data.tag] ?? null}
                  <Typography variant="body2Medium" color="text.dark">
                    {INSIGHT_TAG_MAP[data.tag]?.label || data.tag}
                  </Typography>
                </TagWithIcon>
                <Box
                  component="span"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  {focusAreas?.map((focusArea, index) => (
                    <Box
                      component="span"
                      key={focusArea}
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      {index > 0 && (
                        <Box
                          component="span"
                          sx={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "9999px",
                            backgroundColor: "#718096",
                          }}
                        />
                      )}
                      <Typography
                        sx={{
                          color: "#1A202C",
                          fontSize: "14px",
                          fontWeight: 400,
                          lineHeight: "20px",
                        }}
                      >
                        {INSIGHT_TAG_MAP[focusArea]?.label || focusArea}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                minWidth: "120px",
                alignSelf: "stretch",
                justifyContent: "center",
              }}
            >
              <OrdersText
                style={{
                  textAlign: "right",
                  width: "100%",
                  fontSize: "12px",
                  fontWeight: 400,
                }}
              >
                {data.affected_orders}/{data["Total Orders"]} Orders affected
              </OrdersText>
              <Box
                sx={{
                  alignSelf: "stretch",
                  height: "6px",
                  backgroundColor: "#E8EAF6",
                  borderRadius: "100px",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    width: `${(data.affected_orders / data["Total Orders"]) * 100}%`,
                    backgroundColor: "#D32F2F",
                    borderRadius: "100px",
                  }}
                />
              </Box>
            </Box>
          </Box>
        )}
        {/* Recruiter View Header */}
        {personaType === "recruiter" && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              backgroundColor: "#ffffff",
              padding: "16px",
              borderRadius: "12px",
              border: "1px solid",
              borderColor: "#E2E8F0",
              ...(!isNoInsight && { minHeight: 150 }),
              justifyContent: isDetailedInsightsTableLoading ? "center" : "flex-start",
              alignItems: isDetailedInsightsTableLoading ? "center" : "stretch",
            }}
          >
            {isDetailedInsightsTableLoading ? (
              <WidgetLoader />
            ) : (
              <>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <Box sx={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <Typography variant="subtitle2Medium" color="text.darker">
                        {orderDetails?.job_name || data.Title}
                      </Typography>
                      <Typography variant="body2Regular" color="text.main">
                        (ID: {firstOrderId ?? orderDetails?.job_id ?? data.ID})
                      </Typography>
                      <LightTooltip
                        title={isOrderIdCopied ? "Copied!" : "Copy order ID"}
                        placement="bottom"
                        arrow
                        sx={{
                          backgroundColor: "#ffffff",
                        }}
                      >
                        <Box
                          component="button"
                          type="button"
                          onClick={copyOrderId}
                          sx={{
                            padding: 0,
                            border: "none",
                            background: "none",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          aria-label="Copy ID"
                        >
                          <Icon name="copy" />
                        </Box>
                      </LightTooltip>
                      {!isNoInsight && <PriorityChip insightPriority={data.Priority} />}
                    </Box>
                    <Typography variant="body1Regular" color="text.main">
                      {orderDetails?.job_category || "N/A"} |&nbsp;
                      {orderDetails?.job_company || "N/A"}
                    </Typography>
                  </Box>
                  <Button
                    variant="outlined"
                    onClick={() => setOrderDetailsExpanded((prev) => !prev)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 16px",
                      border: "1px solid",
                      borderColor: "border.main",
                      borderRadius: "8px",
                      color: "#303F9F",
                      fontWeight: 500,
                      fontSize: "14px",
                      textTransform: "none",
                      flexShrink: 0,
                      "&:hover": {
                        borderColor: "#303F9F",
                        backgroundColor: "action.hover",
                      },
                    }}
                  >
                    View Order Details
                    <Icon
                      name="chevron-down"
                      style={{
                        transform: orderDetailsExpanded ? "rotate(180deg)" : "none",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </Button>
                </Box>
                {!isNoInsight && (
                  <Box sx={{ display: "flex", gap: "8px" }}>
                    <TagWithIcon>
                      {TAG_ICON_MAP[data.tag] ?? null}
                      <Typography variant="body2Medium" color="text.dark">
                        {INSIGHT_TAG_MAP[data.tag]?.label || data.tag}
                      </Typography>
                    </TagWithIcon>
                    <FocusAreasList>
                      {focusAreas?.map((focusArea) => (
                        <FocusAreaItem key={focusArea}>
                          <Typography variant="body2Medium" color="text.darker">
                            {INSIGHT_TAG_MAP[focusArea]?.label || focusArea}
                          </Typography>
                        </FocusAreaItem>
                      ))}
                    </FocusAreasList>
                  </Box>
                )}
                <Collapse in={orderDetailsExpanded} timeout="auto">
                  <Box
                    sx={{
                      padding: "20px",
                      background: "#F7FAFC",
                      borderRadius: "4px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                      }}
                    >
                      {ORDER_DETAIL_FIELDS.map(
                        ({ key, label, orderDetailsKey, orderDetailsResolver, tableKey }) => {
                          const odValue = orderDetailsResolver
                            ? orderDetailsResolver(orderDetails)
                            : orderDetailsKey
                              ? orderDetails?.[orderDetailsKey]
                              : null;
                          const value =
                            odValue != null && odValue !== ""
                              ? odValue
                              : (firstTableRow?.[tableKey || key] ??
                                firstTableRow?.[key] ??
                                data?.[key] ??
                                data?.[orderDetailsKey]);
                          const displayValue =
                            value != null && value !== "" ? String(value) : "N/A";
                          return (
                            <Box
                              key={key}
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "8px",
                              }}
                            >
                              <Typography
                                sx={{
                                  color: "#718096",
                                  fontSize: 14,
                                  fontWeight: 400,
                                  lineHeight: "20px",
                                }}
                              >
                                {label}
                              </Typography>
                              <Typography
                                sx={{
                                  color: "#1A202C",
                                  fontSize: 16,
                                  fontWeight: 500,
                                  lineHeight: "24px",
                                }}
                              >
                                {displayValue}
                              </Typography>
                            </Box>
                          );
                        }
                      )}
                    </Box>
                  </Box>
                </Collapse>
              </>
            )}
          </Box>
        )}
        {/* TA Lead View Header (default) */}
        {personaType === "ta_lead" && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              backgroundColor: "#ffffff",
              padding: "16px",
              borderRadius: "8px",
            }}
          >
            <Box sx={{ display: "flex", gap: "8px" }}>
              <Typography variant="subtitle2Medium" color="text.darker">
                {data.Title}
              </Typography>
              <PriorityChip insightPriority={data.Priority} />
            </Box>
            <Box sx={{ display: "flex", gap: "8px" }}>
              <TagWithIcon>
                {TAG_ICON_MAP[data.tag] ?? null}
                <Typography variant="body2Medium" color="text.dark">
                  {INSIGHT_TAG_MAP[data.tag]?.label || data.tag}
                </Typography>
              </TagWithIcon>
              <FocusAreasList>
                {focusAreas?.map((focusArea, index) => (
                  <FocusAreaItem key={focusArea}>
                    <Typography variant="body2Medium" color="text.darker">
                      {INSIGHT_TAG_MAP[focusArea]?.label || focusArea}
                    </Typography>
                  </FocusAreaItem>
                ))}
              </FocusAreasList>
            </Box>
          </Box>
        )}
      </Header>
      <Body>
        {personaType !== "recruiter" && !isNoInsight && (
          <Overview
            insight={data}
            onSearchTableTextChange={handleSearchTableTextChange}
            setShouldScrollToTable={setShouldScrollToTable} // Pass the scroll state setter
            entityAffected={entityAffected}
            jobCategoriesAffected={jobCategoriesAffected}
            orders={orders}
            totalOrders={totalOrders}
          />
        )}
        {personaType === "recruiter" &&
          (isDetailedInsightsTableLoading || recruiterSummaryMetrics) && (
            <Box
              sx={{
                padding: "24px",
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                border: "1px solid",
                borderColor: "#E2E8F0",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                minHeight: 80,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {isDetailedInsightsTableLoading ? (
                <WidgetLoader />
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    width: "100%",
                    // justifyContent: "space-between",
                    gap: "32px",
                  }}
                >
                  <Box
                    sx={{
                      width: "33.33%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                      }}
                    >
                      <Target color="#718096" />
                      <Box
                        sx={{
                          flex: "1 1 0",
                          minWidth: 0,
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#718096",
                            fontSize: 14,
                            fontWeight: 400,
                            lineHeight: "20px",
                          }}
                        >
                          Fill Probability
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <Typography
                            sx={{
                              color: "#1A202C",
                              fontSize: 16,
                              fontWeight: 500,
                              lineHeight: "24px",
                            }}
                          >
                            {recruiterSummaryMetrics.fillProbPct != null
                              ? `${recruiterSummaryMetrics.fillProbPct}%`
                              : "—"}
                            {recruiterSummaryMetrics.fillProbLabel
                              ? ` | ${recruiterSummaryMetrics.fillProbLabel}`
                              : ""}
                          </Typography>
                          <Box
                            sx={{
                              width: 49,
                              height: 6,
                              borderRadius: "100px",
                              backgroundColor: "#E2E8F0",
                              overflow: "hidden",
                            }}
                          >
                            <Box
                              sx={{
                                width: `${Math.min(
                                  100,
                                  recruiterSummaryMetrics.fillProbPct ?? 0
                                )}%`,
                                height: "100%",
                                borderRadius: "100px",
                                backgroundColor: recruiterSummaryMetrics.fillProbColor,
                              }}
                            />
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                    <Divider orientation="vertical" flexItem />
                  </Box>
                  <Box
                    sx={{
                      width: "33.33%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                      }}
                    >
                      <Calendar color="#718096" />
                      <Box
                        sx={{
                          flex: "1 1 0",
                          minWidth: 0,
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#718096",
                            fontSize: 14,
                            fontWeight: 400,
                            lineHeight: "20px",
                          }}
                        >
                          Time to Fill
                        </Typography>
                        <Typography
                          sx={{
                            color: "#1A202C",
                            fontSize: 16,
                            fontWeight: 500,
                            lineHeight: "24px",
                          }}
                        >
                          {recruiterSummaryMetrics.timeToFill != null &&
                          recruiterSummaryMetrics.timeToFill !== ""
                            ? `${recruiterSummaryMetrics.timeToFill} days`
                            : "—"}
                        </Typography>
                      </Box>
                    </Box>
                    <Divider orientation="vertical" flexItem />
                  </Box>
                  <Box sx={{ width: "33.33%" }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                      }}
                    >
                      <MousePointerClick color="#718096" />
                      <Box
                        sx={{
                          flex: "1 1 0",
                          minWidth: 0,
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                        }}
                      >
                        <Typography
                          sx={{
                            color: "#718096",
                            fontSize: 14,
                            fontWeight: 400,
                            lineHeight: "20px",
                          }}
                        >
                          Risk
                        </Typography>
                        {recruiterSummaryMetrics.riskLabel ? (
                          <Box
                            component="span"
                            sx={{
                              padding: "4px 8px",
                              borderRadius: "8px",
                              backgroundColor: recruiterSummaryMetrics.riskStyle.bgColor,
                              color: recruiterSummaryMetrics.riskStyle.color,
                              fontSize: 12,
                              fontWeight: 500,
                              lineHeight: "18px",
                              alignSelf: "flex-start",
                            }}
                          >
                            {recruiterSummaryMetrics.riskLabel}
                          </Box>
                        ) : (
                          <Typography
                            sx={{
                              color: "#1A202C",
                              fontSize: 16,
                              fontWeight: 500,
                              lineHeight: "24px",
                            }}
                          >
                            —
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          )}
        {/* Recruiter: Assigned To & Recommended Reallocation (shown only when redirected from table row click) */}
        {personaType === "recruiter" && isRedirectedFromTable && assignedRecruiter && (
          <AssignedToContainer>
            <Typography variant="subtitle2SemiBold" color="text.darker">
              Assigned to
            </Typography>
            {isAssignedToLoading ? (
              <Box sx={{ display: "flex", gap: "24px" }}>
                <Skeleton variant="rounded" width="100%" height={120} />
              </Box>
            ) : hasReallocationData ? (
              /* ── View A: 50/50 split — recruiter info + reallocation ── */
              <AssignedToSplitContainer>
                <AssignedToLeftPanel>
                  {/* Recruiter Info */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      padding: "12px 16px",
                    }}
                  >
                    <Avatar
                      sx={{
                        backgroundColor: "primary.lighter",
                        height: "40px",
                        width: "40px",
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      <Typography variant="body2Medium" color="primary.main">
                        {getInitials(assignedRecruiter.name)}
                      </Typography>
                    </Avatar>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <Typography variant="body1SemiBold" color="text.darker">
                          {assignedRecruiter.name}
                        </Typography>
                        {assignedRecruiter.bandwidth && (
                          <BandwidthChip type={assignedRecruiter.bandwidth}>
                            <Typography variant="body2Medium">
                              {assignedRecruiter.bandwidth}
                            </Typography>
                          </BandwidthChip>
                        )}
                      </Box>
                      {assignedRecruiter.email && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Typography variant="body1Regular" color="text.main">
                            {assignedRecruiter.email.toLowerCase()}
                          </Typography>
                          <Tooltip
                            title={isEmailCopied ? "Copied!" : "Copy email"}
                            arrow
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "#FFFFFF",
                                  color: "text.main",
                                  border: "1px solid #E2E8F0",
                                  fontSize: "12px",
                                  "& .MuiTooltip-arrow": {
                                    color: "#FFFFFF",
                                    "&::before": { border: "1px solid #E2E8F0" },
                                  },
                                },
                              },
                            }}
                          >
                            <Box
                              component="span"
                              sx={{
                                cursor: "pointer",
                                display: "inline-flex",
                                color: "primary.main",
                                "&:hover": { opacity: 0.7 },
                              }}
                              onClick={() => {
                                navigator.clipboard.writeText(assignedRecruiter.email).then(() => {
                                  setIsEmailCopied(true);
                                  setTimeout(() => setIsEmailCopied(false), 1500);
                                });
                              }}
                            >
                              <Icon name="copy" style={{ fontSize: 14 }} />
                            </Box>
                          </Tooltip>
                        </Box>
                      )}
                    </Box>
                  </Box>
                  {/* Avg Time to Fill with sparkline */}
                  <MetricWithSparkline>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
                      <Typography variant="body1Regular" color="text.main">
                        Avg Time to Fill for recruiter
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                        <Typography variant="h6" color="text.darker">
                          {assignedRecruiter.avgTtf != null
                            ? `${Math.round(assignedRecruiter.avgTtf)}days`
                            : "—"}
                        </Typography>
                        {assignedRecruiter.benchmarkTtf != null && (
                          <MetricBenchmark>
                            &bull; Benchmark: {Math.round(assignedRecruiter.benchmarkTtf)}days
                          </MetricBenchmark>
                        )}
                      </Box>
                    </Box>
                    {ttfChartOptions && (
                      <SparklineWrapper>
                        <Chart options={ttfChartOptions} />
                      </SparklineWrapper>
                    )}
                  </MetricWithSparkline>
                  {/* Fill Probability with sparkline */}
                  <MetricWithSparkline>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
                      <Typography variant="body1Regular" color="text.main">
                        Fill Probability for recruiter
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                        <Typography variant="h6" color="text.darker">
                          {assignedRecruiter.fillProb != null
                            ? `${(Number(assignedRecruiter.fillProb) * 100).toFixed(1)}%`
                            : "—"}
                        </Typography>
                        {assignedRecruiter.benchmarkFillProb != null && (
                          <MetricBenchmark>
                            &bull; Benchmark:{" "}
                            {(Number(assignedRecruiter.benchmarkFillProb) * 100).toFixed(0)}%
                          </MetricBenchmark>
                        )}
                      </Box>
                    </Box>
                    {fillProbChartOptions && (
                      <SparklineWrapper>
                        <Chart options={fillProbChartOptions} />
                      </SparklineWrapper>
                    )}
                  </MetricWithSparkline>
                </AssignedToLeftPanel>
                <Divider orientation="vertical" flexItem sx={{ borderColor: "#CBD5E0" }} />
                <AssignedToRightPanel>
                  <Typography variant="subtitle2SemiBold" color="text.dark">
                    Recommended reallocation
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Typography variant="body2Regular" color="text.main">
                      can be reallocated to
                    </Typography>
                    <ArrowRight size={14} />
                  </Box>
                  <ReallocationChipList>
                    {reallocationRecommendations.flatMap((rec) =>
                      rec.to_recruiters.map((recruiter, idx) => (
                        <Box
                          key={`${recruiter}-${idx}`}
                          sx={{
                            padding: "8px 12px",
                            borderRadius: "8px",
                            border: "1px solid #E2E8F0",
                            background: "#F7FAFC",
                          }}
                        >
                          <Typography variant="body1Regular" color="text.dark">
                            {formatNameFromEmail(recruiter)}
                          </Typography>
                        </Box>
                      ))
                    )}
                  </ReallocationChipList>
                  {reallocationRecommendations[0]?.expected_improvement && (
                    <div
                      style={{
                        borderRadius: "8px",
                        padding: "1px",
                        background:
                          "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "10px 16px",
                          background: "linear-gradient(0deg, #E4E8FF6E, #E4E8FF6E), #FFFFFF",
                          borderRadius: "7px",
                        }}
                      >
                        <svg width="0" height="0" style={{ position: "absolute" }}>
                          <defs>
                            <linearGradient
                              id="predictedImpactIconGradient"
                              x1="0%"
                              y1="100%"
                              x2="100%"
                              y2="0%"
                            >
                              <stop offset="-16.61%" stopColor="#1976D2" />
                              <stop offset="43.06%" stopColor="#283593" />
                              <stop offset="166.73%" stopColor="#EC407A" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            "& svg path": {
                              fill: "url(#predictedImpactIconGradient)",
                            },
                          }}
                        >
                          <PredictedImpactIcon width={14} height={20} />
                        </Box>
                        <Box>
                          <Typography variant="body1Regular" color="text.main">
                            You need to balance workload across team
                          </Typography>
                          <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            <Typography variant="body1Regular" color="text.darker">
                              Predicted Impact:
                            </Typography>
                            <Typography variant="body1Regular" color="text.main">
                              {reallocationRecommendations[0].expected_improvement}
                            </Typography>
                          </Box>
                        </Box>
                      </div>
                    </div>
                  )}
                </AssignedToRightPanel>
              </AssignedToSplitContainer>
            ) : (
              /* ── View B: Full width — no reallocation, with sparkline graphs ── */
              <AssignedToSection>
                {/* Section 1: Recruiter Info */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flex: "1 1 0",
                    border: "1px solid #E2E8F0",
                    borderRadius: "12px",
                    padding: "12px 16px",
                  }}
                >
                  <Avatar
                    sx={{
                      backgroundColor: "primary.lighter",
                      height: "40px",
                      width: "40px",
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    <Typography variant="body2Medium" color="primary.main">
                      {getInitials(assignedRecruiter.name)}
                    </Typography>
                  </Avatar>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <Typography variant="body1SemiBold" color="text.darker">
                        {assignedRecruiter.name}
                      </Typography>
                      {assignedRecruiter.bandwidth && (
                        <BandwidthChip type={assignedRecruiter.bandwidth}>
                          <Typography variant="body2Medium">
                            {assignedRecruiter.bandwidth}
                          </Typography>
                        </BandwidthChip>
                      )}
                    </Box>
                    {assignedRecruiter.email && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Typography variant="body1Regular" color="text.main">
                          {assignedRecruiter.email.toLowerCase()}
                        </Typography>
                        <Tooltip
                          title={isEmailCopied ? "Copied!" : "Copy email"}
                          arrow
                          componentsProps={{
                            tooltip: {
                              sx: {
                                backgroundColor: "#FFFFFF",
                                color: "text.main",
                                border: "1px solid #E2E8F0",
                                fontSize: "12px",
                                "& .MuiTooltip-arrow": {
                                  color: "#FFFFFF",
                                  "&::before": { border: "1px solid #E2E8F0" },
                                },
                              },
                            },
                          }}
                        >
                          <Box
                            component="span"
                            sx={{
                              cursor: "pointer",
                              display: "inline-flex",
                              color: "primary.main",
                              "&:hover": { opacity: 0.7 },
                            }}
                            onClick={() => {
                              navigator.clipboard.writeText(assignedRecruiter.email).then(() => {
                                setIsEmailCopied(true);
                                setTimeout(() => setIsEmailCopied(false), 1500);
                              });
                            }}
                          >
                            <Icon name="copy" style={{ fontSize: 14 }} />
                          </Box>
                        </Tooltip>
                      </Box>
                    )}
                  </Box>
                </Box>
                {/* Section 2: Avg Time to Fill with sparkline */}
                <MetricWithSparkline
                  style={{ borderRight: "1px solid #E2E8F0", paddingRight: "24px" }}
                >
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
                    <Typography variant="body1Regular" color="text.main">
                      Avg Time to Fill for recruiter
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                      <Typography variant="h6" color="text.darker">
                        {assignedRecruiter.avgTtf != null
                          ? `${Math.round(assignedRecruiter.avgTtf)} days`
                          : "—"}
                      </Typography>
                      {assignedRecruiter.benchmarkTtf != null && (
                        <MetricBenchmark>
                          &bull; Benchmark: {Math.round(assignedRecruiter.benchmarkTtf)}&nbsp;days
                        </MetricBenchmark>
                      )}
                    </Box>
                  </Box>
                  {ttfChartOptions && (
                    <SparklineWrapper>
                      <Chart options={ttfChartOptions} />
                    </SparklineWrapper>
                  )}
                </MetricWithSparkline>
                {/* Section 3: Fill Probability with sparkline */}
                <MetricWithSparkline>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
                    <Typography variant="body1Regular" color="text.main">
                      Fill Probability for recruiter
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                      <Typography variant="h6" color="text.darker">
                        {assignedRecruiter.fillProb != null
                          ? `${(Number(assignedRecruiter.fillProb) * 100).toFixed(1)}%`
                          : "—"}
                      </Typography>
                      {assignedRecruiter.benchmarkFillProb != null && (
                        <MetricBenchmark>
                          &bull; Benchmark:{" "}
                          {(Number(assignedRecruiter.benchmarkFillProb) * 100).toFixed(0)}%
                        </MetricBenchmark>
                      )}
                    </Box>
                  </Box>
                  {fillProbChartOptions && (
                    <SparklineWrapper>
                      <Chart options={fillProbChartOptions} />
                    </SparklineWrapper>
                  )}
                </MetricWithSparkline>
              </AssignedToSection>
            )}
          </AssignedToContainer>
        )}
        {/* Recruiter: Order Highlights from funnel dropout data */}
        {personaType === "recruiter" && isNoInsight && rowData?.highlight_text && (
          <OrderHighlightsWrapper>
            <Typography variant="subtitle2SemiBold" color="text.darker">
              Order highlights
            </Typography>
            <OrderHighlightsOuter>
              <OrderHighlightsContainer>
                <MagicAiIcon width={16} height={24} />
                <Typography variant="body1Regular" color="text.main">
                  {rowData.highlight_text}
                </Typography>
              </OrderHighlightsContainer>
            </OrderHighlightsOuter>
          </OrderHighlightsWrapper>
        )}

        {/* Why Happened V2 + Analysis & Recommendations (all personas) */}
        {!isNoInsight &&
          (whyHappenedV2?.length > 0 ? (
            <WhyHappenedSection
              whyHappenedV2={whyHappenedV2}
              recommendations={recommendations}
              insightId={data.ID}
              personaType={personaType}
              widgets={widgetList}
            />
          ) : (
            /* Fallback: old What happened / Why happened / Recommendations layout */
            <Box
              sx={{
                padding: "24px",
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                border: "1px solid",
                borderColor: "border.light",
                display: "flex",
                flexDirection: "row",
                gap: "24px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                  border: "1px solid",
                  borderColor: "border.light",
                  borderRadius: "8px",
                  padding: "20px",
                  height: "400px",
                  minHeight: "400px",
                  overflowY: "auto",
                  flex: 1,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                  }}
                >
                  <Typography variant="subtitle2SemiBold" color="text.darker">
                    What happened:
                  </Typography>
                  <Typography variant="body1Regular" color="text.darker">
                    {whatHappened}
                  </Typography>
                </Box>
                <Divider />
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                  }}
                >
                  <Typography variant="subtitle2SemiBold" color="text.darker">
                    Why it happened:
                  </Typography>
                  <Box>
                    <Typography variant="body1Regular" color="text.dark">
                      Perfect storm of factors:
                    </Typography>
                    {whyHappened.map((item, idx) => (
                      <Typography variant="body1Regular" key={idx} color="text.dark">
                        {idx + 1}.&nbsp;
                        {item}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                  border: "1px solid",
                  borderColor: "#1976D2",
                  borderRadius: "8px",
                  padding: "20px",
                  height: "400px",
                  minHeight: "400px",
                  overflowY: "auto",
                  flex: 1,
                }}
              >
                <Typography variant="subtitle2Medium" color="text.darker">
                  Recommendations
                </Typography>
                {recommendations.map((rec, idx) => {
                  const label = rec.heading || rec.actionLabel;
                  const description = rec.action || rec.actionDescription;
                  const isTangible =
                    rec.action_type === "Tangible" || rec.actionType === "Tangible";

                  return (
                    <React.Fragment key={idx}>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                          alignItems: "flex-start",
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                          <Icon name="ai" />
                          <Typography variant="subtitle2SemiBold" color="text.darker">
                            {label}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            gap: "0px",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Typography
                            variant="body1Regular"
                            color="text.dark"
                            style={{ width: isTangible ? "70%" : "100%" }}
                          >
                            {description}
                          </Typography>
                          {isTangible && (
                            <ImmediateFix>
                              <Icon name="lightning" />
                              Immediate fix
                            </ImmediateFix>
                          )}
                        </Box>
                      </Box>
                      {idx !== recommendations.length - 1 && <Divider />}
                    </React.Fragment>
                  );
                })}
              </Box>
            </Box>
          ))}
        {!isNoInsight && (
          <Box
            sx={{
              padding: "24px",
              backgroundColor: "success.lighter",
              borderRadius: "8px",
              border: "1px solid",
              borderColor: "success.light",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Box component="span" sx={{ display: "inline-flex", color: "success.main" }}>
                <PredictedImpactIcon width={14} height={20} />
              </Box>
              <Typography variant="subtitle2SemiBold" color="text.darker">
                Predicted Impact
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: "16px",
                marginTop: "16px",
              }}
            >
              {expectedOutcome?.map((item, idx) => {
                // Handle both formats:
                // New API format: { heading: "Reduce high-risk orders by", quantity: "1 orders" }
                // Old format: { "Increase Fill probability by": "25%" }
                const key = item.heading || Object.keys(item)[0];
                const value = item.quantity || item[Object.keys(item)[0]];
                return (
                  <Box
                    key={idx}
                    sx={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      padding: "16px",
                      backgroundColor: "#fff",
                      borderRadius: "8px",
                    }}
                  >
                    <Typography variant="body1Regular" color="text.dark">
                      {key}
                    </Typography>
                    <Typography variant="h6" color="text.darker">
                      {value}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}

        {/* <Section>
          <RecommendationsTitle>Expected outcome</RecommendationsTitle>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <RecommendationIcon>
              <Icon name="check-circle" />
            </RecommendationIcon>
            <RecommendationText>
              {recommendations.expected_outcome}
            </RecommendationText>
          </div>
        </Section> */}
        {/* For TA Lead and Manager views: show ImpactedJobs table */}
        {!isNoInsight && (personaType === "ta_lead" || personaType === "manager") && (
          <div style={{ height: "100%" }} ref={tableRef}>
            <ImpactedJobs
              config={{}}
              searchedTableText={searchedTableText}
              setSearchedTableText={handleSearchTableTextChange}
              insight={data}
              widgetId={getDetailedInsightsTableWidgetId(widgetList)}
              reportsWidgetId={getDetailedInsightsTableReportsWidgetId(widgetList)}
              onOrderClick={onOrderClick}
              issueOptions={insightsIssueOptions}
            />
          </div>
        )}
        {/* For Recruiter view: show recruiter hiring funnel (orderId API) in OrderFunnelAnalysis only */}
        {personaType === "recruiter" && (
          <>
            {isRecruiterHiringFunnelLoadingState ? (
              <EmptyContainer>
                <WidgetLoader />
              </EmptyContainer>
            ) : recruiterHiringFunnelData?.length > 0 ? (
              <OrderFunnelAnalysis
                data={recruiterHiringFunnelData}
                config={RECRUITER_HIRING_FUNNEL_CONFIG}
              />
            ) : (
              <Box
                sx={{
                  padding: "24px",
                  backgroundColor: "#ffffff",
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  minHeight: 346,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <EmptyStateWithSVG
                  text="No hiring funnel insights to show"
                  subtext="Looks like there are currently no hiring funnel insights. Check back later for updates!"
                />
              </Box>
            )}
          </>
        )}
      </Body>
    </DetailedInsightsContainer>
  );
};

export default DetailedInsights;
