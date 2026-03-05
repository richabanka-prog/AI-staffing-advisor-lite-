import { Fragment, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  OverviewContainer,
  // Section,
  SectionHeader,
  SectionBody,
  WidgetContainer,
  Sections,
  EmptyContainer,
  OverviewWrapper,
} from "./styles";

import Title from "../../../../../components/common/Title";
import Loader from "../../../../../components/common/Loader";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import EmptyStateWithSVG from "../../../components/EmptyStateWithSVG";

import {
  getOverviewWidget,
  constructSections,
  getTimelineWidget,
} from "./helpers";
import { buildPayload } from "./helpers";
import {
  useGlobalDataStore,
  useGlobalFiltersStore,
} from "../../../../../stores/global";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../../constants/AppConstants";
import { TextContainer, TopCol, TopDivider, TopRow } from "../styles";
import Icon from "../../../../../components/common/Icon";
import { Typography } from "@mui/material";
import JobOutlineIcon from "../../../../../components/common/icons/JobOutlineIcon";
import { LandmarkIcon } from "../../../../../components/common/icons";
import {
  useFetchWidgetData,
  useFetchWidgetsForDashboard,
} from "../../../../../api/common";
import { getDashboardIdForProduct } from "../../../../../utils/helpers";

const Overview = ({
  insight,
  onSearchTableTextChange,
  setShouldScrollToTable,
  entityAffected,
  jobCategoriesAffected,
  orders,
  totalOrders,
}) => {
  console.log("insight", insight);
  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    })),
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    })),
  );

  const {
    data: { data: { nestedDashboard: widgetList = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  const overviewWidget = useMemo(() => {
    if (!widgetList?.length || !insight) return null;
    console.log({ dashboards, widgetList, insight }, "widgetList, insight");
    return getOverviewWidget({ dashboards: widgetList, insight });
  }, [JSON.stringify(widgetList), insight]);

  const timelineWidget = useMemo(() => {
    if (!widgetList?.length || !insight) return null;
    return getTimelineWidget({ dashboards: widgetList });
  }, [JSON.stringify(widgetList), insight]);

  const sections = useMemo(() => {
    if (!insight) return [];
    return constructSections({
      insight,
      onSearchTableTextChange,
      setShouldScrollToTable,
    });
  }, [insight, onSearchTableTextChange, setShouldScrollToTable]);

  const {
    data: { data: { data: analytics = [] } = {} } = {},
    isLoading: isDetailedInsightsLoading,
  } = useFetchWidgetData(
    buildPayload({
      widgetId: overviewWidget?.widgetId,
      filters: {
        insightId: insight.ID,
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      },
    }),
  );

  const {
    data: { data: { data: timeline = [] } = {} } = {},
    isLoading: isTimelineLoading,
  } = useFetchWidgetData(
    buildPayload({
      widgetId: timelineWidget?.widgetId,
      filters: {
        insightId: insight.ID,
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]:
          globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      },
    }),
  );
  console.log({ analytics, timeline }, "analytics, timeline");

  return (
    <OverviewContainer>
      {!isDetailedInsightsLoading &&
        !isTimelineLoading &&
        !!analytics?.length && (
          <OverviewWrapper fullRow={!!overviewWidget?.fullRow}>
            <WidgetContainer fullRow={!!overviewWidget?.fullRow}>
              <overviewWidget.Component
                data={analytics}
                config={overviewWidget.config}
                insight={insight}
                setShouldScrollToTable={setShouldScrollToTable}
              />
            </WidgetContainer>
            <Sections fullRow={!!overviewWidget?.fullRow}>
              {sections?.map((Section, index) => (
                <Fragment key={index}>{Section}</Fragment>
              ))}
            </Sections>
          </OverviewWrapper>
        )}
      <TopRow>
        <TopCol>
          {insight.Category === "client" ? (
            <LandmarkIcon width={24} height={24} />
          ) : (
            <Icon name="building" height={24} width={24} />
          )}
          <TextContainer>
            <Typography
              variant="subtitle2Regular"
              sx={{ color: "#718096", lineHeight: "24px" }}
            >
              {insight.Category === "client" ? "Cost centers" : "Clients"}
            </Typography>
            <Typography
              variant="body1Regular"
              sx={{ color: "#1A202C", lineHeight: "20px" }}
            >
              {entityAffected}
            </Typography>
          </TextContainer>
        </TopCol>
        <TopDivider />
        <TopCol>
          <JobOutlineIcon width={24} height={24} />
          <TextContainer>
            <Typography
              variant="subtitle2Regular"
              sx={{ color: "#718096", lineHeight: "24px" }}
            >
              Orders categories
            </Typography>
            <Typography
              variant="body1Regular"
              sx={{ color: "#1A202C", lineHeight: "20px" }}
            >
              {Object.keys(jobCategoriesAffected).length} order categories
              affected
            </Typography>
          </TextContainer>
        </TopCol>
        <TopDivider />
        <TopCol>
          <Icon name="CRM__hire" height={24} width={24} />
          <TextContainer>
            <Typography
              variant="subtitle2Regular"
              sx={{ color: "#718096", lineHeight: "24px" }}
            >
              Orders
            </Typography>
            <Typography
              variant="body1Regular"
              sx={{ color: "#1A202C", lineHeight: "20px" }}
            >
              {orders?.length} orders affected{" "}
              {totalOrders ? `(out of ${totalOrders})` : ""}
            </Typography>
          </TextContainer>
        </TopCol>
      </TopRow>
      {!isTimelineLoading &&
        !isDetailedInsightsLoading &&
        !!timeline?.length && (
          <timelineWidget.Component
            data={timeline}
            config={timelineWidget?.config}
          />
        )}
      {isDetailedInsightsLoading && (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      )}
      {!isDetailedInsightsLoading && !analytics?.length && (
        <EmptyContainer>
          <EmptyStateWithSVG />
        </EmptyContainer>
      )}
    </OverviewContainer>
  );
};

export default Overview;
