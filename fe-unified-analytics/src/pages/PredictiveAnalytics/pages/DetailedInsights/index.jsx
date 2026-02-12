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
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
        [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: globalFilters[GLOBAL_FILTER_KEYS.CURRENCY_RATE]
      }
    }));

  const tag = JSON.parse(data.Tags)[0]
  const clientOrderMap = JSON.parse(data["Client Order Map"])
  const costCenterOrderMap = JSON.parse(data["Cost Center Order Map"])
  const jobCategoriesAffected = JSON.parse(data["Job Categories Affeted"])
  const whatHappened = data["What Happened"]
  const whyHappened = JSON.parse(data["Why Happened"])
  const recommendations = JSON.parse(data["Recommendations"])
  const orders = JSON.parse(data["Order Ids"])
  const totalOrders = data?.["Total Orders"]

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
              {data.focus_areas?.map((focusArea, index) => (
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
            }}
          >
            <Typography variant="subtitle2Medium" color="text.darker">
              Recommendations
            </Typography>
            {recommendations.map((rec, idx) => (
              <>
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: "8px" }}
                >
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "4px" }}
                  >
                    <Icon name="ai" />
                    <Typography variant="subtitle2SemiBold" color="text.darker">
                      {rec.actionLabel}
                    </Typography>
                  </Box>

                  <Typography variant="body1Regular" color="text.dark">
                    {rec.actionDescription}
                  </Typography>
                  {rec.actionType === "Tangible" && (
                    <ImmediateFix>
                      <Icon name="lightning" />
                      Immediate fix
                    </ImmediateFix>
                  )}
                </Box>
                {idx !== recommendations.length - 1 && <Divider />}
              </>
            ))}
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
            {data?.expected_outcome?.map((item, idx) => {
              const key = Object.keys(item)[0];
              const value = item[key];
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
