import React, {
  useMemo,
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";
import { useShallow } from "zustand/react/shallow";

import {
  DetailedInsightsContainer,
  Header,
  BackContainer,
  BackText,
  Body,
  EmptyContainer,
  ImmediateFix,
} from "./styles";
import { Target, Calendar, MousePointerClick } from "lucide-react";

import Icon from "../../../../components/common/Icon";
import ImpactedJobs from "../../../../widgets/PredictiveAnalytics/detailedInsights/ImpactedJobsTable";
import Overview from "./Overview";

import {
  INSIGHT_TAG_MAP,
  FILL_PROBABILITY_LABEL_MAP,
  RISK_LABEL_MAP,
} from "../../constants";
import {
  buildPayload,
  getDetailedInsightsTableWidgetId,
  getFunnelBottleneckWidgetId,
  getRecruiterHiringFunnelWidgetId,
  RECRUITER_HIRING_FUNNEL_CONFIG,
} from "./helpers";
import {
  buildPayload as buildRecruiterHiringFunnelPayload,
  buildQueryKey as buildRecruiterHiringFunnelQueryKey,
} from "../Overview/apiBuilders/RecruiterBuilder/HiringFunnel";
import {
  useGlobalDataStore,
  useGlobalFiltersStore,
} from "../../../../stores/global";
import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants";
import Loader from "../../../../components/common/Loader";
import WidgetLoader from "../../../../components/common/WidgetLoader";
import Mixpanel from "../../../../services/MixPanel";
import {
  Box,
  Button,
  Collapse,
  Divider,
  Skeleton,
  Typography,
} from "@mui/material";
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
import { getDashboardIdForProduct } from "../../../../utils/helpers";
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
      if (
        (sanitized.startsWith("[") || sanitized.startsWith("{")) &&
        sanitized.includes("'")
      ) {
        sanitized = sanitized.replace(/'/g, '"');
      }
      return JSON.parse(sanitized);
    } catch {
      return fallback;
    }
  }
};

const ORDER_DETAIL_FIELDS = [
  { key: "Cost Center", label: "Cost Center" },
  { key: "Region", label: "Region" },
  { key: "Branch", label: "Branch" },
  { key: "Order Location", label: "Location" },
  { key: "Days Open", label: "Days open" },
];

const DetailedInsights = ({
  data,
  onClose,
  personaType = "ta_lead",
  selectedPersona,
}) => {
  const [searchedTableText, setSearchedTableText] = useState("");
  const [shouldScrollToTable, setShouldScrollToTable] = useState(false);
  const [orderDetailsExpanded, setOrderDetailsExpanded] = useState(false);
  const [isOrderIdCopied, setIsOrderIdCopied] = useState(false);
  const tableRef = useRef(null);

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    })),
  );

  const {
    dashboards,
  } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
  })));

  const {
    data: { data: { nestedDashboard: widgetList = [], recruiterDashboard = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({ dashboards, filters: globalFilters, productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey })
  });

  const {
    data: { data: { data: table = [] } = {} } = {},
    isPending: isDetailedInsightsTableLoading
  } =
    useFetchWidgetData(buildPayload({
      widgetId: getDetailedInsightsTableWidgetId(widgetList),
      filters: {
        insightId: data.ID,
        orderParam: "all^_orders",
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
        [GLOBAL_FILTER_KEYS.CURRENCY_RATE]:
          globalFilters[GLOBAL_FILTER_KEYS.CURRENCY_RATE],
      },
    }),
    );

  // Funnel data API call for recruiter view (OrderFunnelAnalysis)
  const funnelPayloadFilters = useMemo(
    () => ({
      insightId: data.ID,
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]:
        globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]:
        globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]:
        globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
    }),
    [
      data.ID,
      globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
    ],
  );

  const {
    data: { data: { data: funnelData = [] } = {} } = {},
    isLoading: isFunnelDataLoading,
    isFetching: isFunnelDataFetching,
  } = useFetchWidgetData(
    buildPayload({
      widgetId: getFunnelBottleneckWidgetId(widgetList),
      filters: funnelPayloadFilters,
    }),
  );

  const isFunnelLoading =
    (isFunnelDataLoading || isFunnelDataFetching) && !funnelData?.length;
  const tag = data.tag;
  const clientOrderMap = safeJsonParse(data["Client Order Map"], {});
  const costCenterOrderMap = safeJsonParse(data["Cost Center Order Map"], {});
  const jobCategoriesAffected = safeJsonParse(
    data["Job Categories Affeted"],
    {},
  );
  const whatHappened = data["What Happened"];
  const whyHappened = safeJsonParse(data["Why Happened"], []);
  const orders = safeJsonParse(data["Order Ids"], []);
  const totalOrders = data?.["Total Orders"];
  const firstOrderId = orders?.[0];

  // Recruiter hiring funnel API (overview widget with single orderId) – used when recruiter and firstOrderId exist
  const recruiterHiringFunnelApi = useMemo(() => {
    const widgetId = getRecruiterHiringFunnelWidgetId(recruiterDashboard);
    console.log({ widgetId, personaType })
    if (personaType !== "recruiter" || !widgetId) {
      return {
        queryKey: ["recruiter-hiring-funnel-disabled"],
        payload: null,
        apiIdentifier: widgetId || "disabled",
        enabled: false,
      };
    }
    const filters = {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]:
        globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]:
        globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]:
        globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      recruiterId: selectedPersona?.id,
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
    };
  }, [
    personaType,
    widgetList,
    firstOrderId,
    globalFilters,
    selectedPersona?.id,
  ]);

  const {
    data: recruiterHiringFunnelResponse,
    isLoading: isRecruiterHiringFunnelLoading,
    isFetching: isRecruiterHiringFunnelFetching,
  } = useFetchWidgetData(recruiterHiringFunnelApi);

  console.log({ recruiterHiringFunnelResponse, isRecruiterHiringFunnelLoading, isRecruiterHiringFunnelFetching, recruiterHiringFunnelApi })

  const recruiterHiringFunnelData =
    recruiterHiringFunnelResponse?.data?.data ?? [];
  const isRecruiterHiringFunnelLoadingState =
    (isRecruiterHiringFunnelLoading || isRecruiterHiringFunnelFetching) &&
    !recruiterHiringFunnelData?.length;
  const showRecruiterHiringFunnel =
    personaType === "recruiter" &&
    firstOrderId != null &&
    firstOrderId !== "" &&
    recruiterHiringFunnelData?.length > 0;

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
    [table],
  );

  const recruiterSummaryMetrics = useMemo(() => {
    if (!firstTableRow) return null;
    const fillProb = firstTableRow["Fill Probability"];
    const fillProbLabel = firstTableRow["Fill Probability Label"];
    const fillProbPct =
      fillProb != null ? parseFloat((Number(fillProb) * 100).toFixed(1)) : null;
    const fillProbColor = fillProbLabel
      ? Object.values(FILL_PROBABILITY_LABEL_MAP).find(
        (item) => item?.label === fillProbLabel,
      )?.color ?? "#E2E8F0"
      : "#E2E8F0";
    const rawTimeToFill = firstTableRow["Average Time to Fill(in days)"];
    const timeToFill =
      rawTimeToFill != null && rawTimeToFill !== ""
        ? Math.round(Number(rawTimeToFill))
        : rawTimeToFill;
    const riskLabel = firstTableRow["Risk Group Label"];
    const riskEntry =
      riskLabel &&
      (RISK_LABEL_MAP[riskLabel] ??
        Object.values(RISK_LABEL_MAP).find(
          (r) => r?.label?.toLowerCase() === String(riskLabel).toLowerCase(),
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
  }, [firstTableRow]);

  const entityAffected = (() => {
    const entity = data.Category;
    if (entity === "client") {
      return `${Object.keys(costCenterOrderMap).length
        } active cost centers affected`;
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
      tableRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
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
    const idToCopy = String(firstTableRow?.["Order ID"] ?? data.ID ?? "");
    if (idToCopy && navigator.clipboard?.writeText) {
      setIsOrderIdCopied(true);
      navigator.clipboard.writeText(idToCopy);
      setTimeout(() => {
        setIsOrderIdCopied(false);
      }, 3000);
    }
  }, [firstTableRow?.["Order ID"], data.ID]);

  return (
    <DetailedInsightsContainer>
      <Header>
        <BackContainer onClick={onClose}>
          <Icon name="arrow-circle-left" height="20" width="20" />
          <BackText>Back to insights list</BackText>
        </BackContainer >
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
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "24px" }}
                >
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "8px" }}
                  >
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
                      {data.Category == "recruiter"
                        ? data.recruiter_name
                        : data.Entity}
                    </Typography>
                  </Box>
                  <BandwidthChip type={data.recruiter_bandwidth}>
                    <Typography variant="body2Medium">
                      {data.recruiter_bandwidth}
                    </Typography>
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
                    width: `${(data.affected_orders / data["Total Orders"]) * 100
                      }%`,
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
              minHeight: 150,
              justifyContent: isDetailedInsightsTableLoading
                ? "center"
                : "flex-start",
              alignItems: isDetailedInsightsTableLoading ? "center" : "stretch",
            }}
          >
            {isDetailedInsightsTableLoading ? (
              <WidgetLoader />
            ) : (
              <>
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: "8px" }}
                >
                  <Box
                    sx={{ display: "flex", gap: "8px", alignItems: "center" }}
                  >
                    <Typography variant="subtitle2Medium" color="text.darker">
                      {firstTableRow?.["Order Title"] ?? data.Title}
                    </Typography>
                    <Typography variant="body2Regular" color="text.main">
                      (ID: {firstTableRow?.["Order ID"] ?? data.ID})
                    </Typography>
                    <LightTooltip
                      title={isOrderIdCopied ? "Copied!" : "Copy job ID"}
                      placement="bottom"
                      arrow
                      sx={{
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <Box
                        component="button"
                        type="button"
                        // onClick={() => {
                        //   const idToCopy = String(firstTableRow?.["Order ID"] ?? data.ID ?? "");
                        //   if (idToCopy && navigator.clipboard?.writeText) {
                        //     navigator.clipboard
                        //       .writeText(idToCopy)
                        //   }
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
                    <PriorityChip insightPriority={data.Priority} />
                  </Box>
                  <Typography variant="body1Regular" color="text.main">
                    {firstTableRow?.["Order Category"] ?? "N/A"} |&nbsp;
                    {firstTableRow?.["Order Company"] ?? "N/A"}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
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
                        transform: orderDetailsExpanded
                          ? "rotate(180deg)"
                          : "none",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </Button>
                </Box>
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
                      {ORDER_DETAIL_FIELDS.map(({ key, label }) => {
                        const value = firstTableRow?.[key];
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
                      })}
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
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  border: "1px solid",
                  borderColor: "border.main",
                  borderRadius: "8px",
                  cursor: "pointer",
                  "&:hover": {
                    backgroundColor: "action.hover",
                  },
                }}
              >
                <Typography variant="body2Medium" color="text.darker">
                  View Order Details
                </Typography>
                <Icon name="chevron-down" />
              </Box>
            </Box>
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
          </Box>
        )}
        {/* TA Lead View Header (default) */}
        {
          personaType === "ta_lead" && (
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
          )
        }
      </Header >
      <Body>
        {personaType !== "recruiter" && (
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
          (isDetailedInsightsTableLoading ||
            (firstTableRow && recruiterSummaryMetrics)) && (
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
                    justifyContent: "space-between",
                    gap: "32px",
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
                                recruiterSummaryMetrics.fillProbPct ?? 0,
                              )}%`,
                              height: "100%",
                              borderRadius: "100px",
                              backgroundColor:
                                recruiterSummaryMetrics.fillProbColor,
                            }}
                          />
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                  <Divider orientation="vertical" flexItem />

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
                            backgroundColor:
                              recruiterSummaryMetrics.riskStyle.bgColor,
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
              )}
            </Box>
          )}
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
                  <Typography
                    variant="body1Regular"
                    key={idx}
                    color="text.dark"
                  >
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
              // Handle both formats:
              // New API: { heading, action, action_type }
              // Old mock: { actionLabel, actionDescription, actionType }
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
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: "4px" }}
                    >
                      <Icon name="ai" />
                      <Typography
                        variant="subtitle2SemiBold"
                        color="text.darker"
                      >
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
                </React.Fragment >
              );
            })
            }
          </Box >
        </Box >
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
            <Box
              component="span"
              sx={{ display: "inline-flex", color: "success.main" }}
            >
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
        {(personaType === "ta_lead" || personaType === "manager") && (
          <div style={{ height: "100%" }} ref={tableRef}>
            {!!isDetailedInsightsTableLoading ? (
              <EmptyContainer>
                <Loader size="medium" />
              </EmptyContainer>
            ) : (
              <ImpactedJobs
                data={table}
                config={{}}
                searchedTableText={searchedTableText}
                setSearchedTableText={handleSearchTableTextChange}
                insight={data}
                widgetId={getDetailedInsightsTableWidgetId(widgetList)}
              />
            )}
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
