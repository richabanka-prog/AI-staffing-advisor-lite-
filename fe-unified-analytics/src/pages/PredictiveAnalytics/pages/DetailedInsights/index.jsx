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
  TitleContainer,
  IconContainer,
  TitleSubtitle,
  Title,
  Subtitle,
  TopRow,
  TopCol,
  TopLabel,
  TopValue,
  Section,
  SectionTitle,
  SectionText,
  List,
  RecommendationsSection,
  RecommendationsTitle,
  RecommendationCard,
  RecommendationIcon,
  RecommendationContent,
  RecommendationTitle,
  RecommendationText,
  TextContainer,
  SectionContent,
  Body,
  EmptyContainer,
  ImmediateFix,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import ImpactedJobs from "../../../../widgets/PredictiveAnalytics/detailedInsights/ImpactedJobsTable";
import Overview from "./Overview";

import { INSIGHT_TAG_MAP } from '../../constants';
import { buildPayload, getDetailedInsightsTableWidgetId } from './helpers';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../../stores/global';
import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from '../../../../constants/AppConstants';
import Loader from '../../../../components/common/Loader';
import Mixpanel from "../../../../services/MixPanel";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { getDashboardIdForProduct } from "../../../../utils/helpers";

const ICON_MAP = {
  Critical: "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  Proactive: "proactive",
};

// Helper to safely parse JSON that may contain NaN, single quotes (Python-style), or double-escaped quotes
const safeJsonParse = (jsonString, fallback = []) => {
  if (!jsonString || typeof jsonString !== "string") {
    return fallback;
  }
  try {
    // First try direct parse
    return JSON.parse(jsonString);
  } catch {
    try {
      // Handle Python-style arrays with single quotes: ['item1', 'item2']
      let sanitized = jsonString;
      // Replace NaN with null
      sanitized = sanitized.replace(/:\s*NaN/g, ": null");
      // Replace double-escaped quotes
      if (sanitized.includes('""')) {
        sanitized = sanitized.replace(/""/g, '"');
      }
      // Replace single quotes with double quotes for Python-style arrays
      // This regex handles: ['text', 'text'] -> ["text", "text"]
      if (sanitized.startsWith("[") && sanitized.includes("'")) {
        sanitized = sanitized.replace(/'/g, '"');
      }
      return JSON.parse(sanitized);
    } catch {
      return fallback;
    }
  }
};

const DetailedInsights = ({ data, onClose }) => {
  const [searchedTableText, setSearchedTableText] = useState("");
  const [shouldScrollToTable, setShouldScrollToTable] = useState(false);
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
    data: { data: { nestedDashboard: widgetList = [] } = {} } = {},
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
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]:
          globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]:
          globalFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.CLIENT_ID]:
          globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID],
        [LOOKER_FILTER_KEYS.CURRENCY_RATE]:
          globalFilters[LOOKER_FILTER_KEYS.CURRENCY_RATE],
      },
    }),
    );
  console.log("detailsInishgts", {
    data,
    table,
  });
  const tag = data.tag;
  const clientOrderMap = safeJsonParse(data["Client Order Map"], {});
  const costCenterOrderMap = safeJsonParse(data["Cost Center Order Map"], {});
  const jobCategoriesAffected = safeJsonParse(data["Job Categories Affeted"], {});
  const whatHappened = data["What Happened"];
  const whyHappened = safeJsonParse(data["Why Happened"], []);
  const orders = safeJsonParse(data["Order Ids"], []);
  const totalOrders = data?.["Total Orders"];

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
      tableRef.current.parentNode.scrollTo({
        top: tableRef.current.offsetTop - tableRef.current.parentNode.offsetTop,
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

  return (
    <DetailedInsightsContainer>
      <Header>
        <BackContainer onClick={onClose}>
          <Icon name="arrow-circle-left" height="20" width="20" />
          <BackText>Back to insights</BackText>
        </BackContainer>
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
      </Header>
      <Body>
        <Overview
          insight={data}
          onSearchTableTextChange={handleSearchTableTextChange}
          setShouldScrollToTable={setShouldScrollToTable} // Pass the scroll state setter
          entityAffected={entityAffected}
          jobCategoriesAffected={jobCategoriesAffected}
          orders={orders}
          totalOrders={totalOrders}
        />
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
              borderColor: "rgb(185, 169, 247)",
              borderRadius: "8px",
              padding: "20px",
              maxHeight: "350px",
              overflowY: "auto",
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
              const isTangible = rec.action_type === "Tangible" || rec.actionType === "Tangible";

              return (
                <React.Fragment key={idx}>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: "8px" }}
                  >
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: "4px" }}
                    >
                      <Icon name="ai" />
                      <Typography variant="subtitle2SemiBold" color="text.darker">
                        {label}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                      <Typography variant="body1Regular" color="text.dark">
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
            <Typography variant="subtitle2SemiBold" color="text.darker">
              Predicted Impact
            </Typography>
            <AutoAwesomeOutlinedIcon
              sx={{ fontSize: "20px", color: "success.main" }}
            />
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
                    backgroundColor: "#F7F8FA",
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
      </Body>
    </DetailedInsightsContainer>
  );
};

export default DetailedInsights;
