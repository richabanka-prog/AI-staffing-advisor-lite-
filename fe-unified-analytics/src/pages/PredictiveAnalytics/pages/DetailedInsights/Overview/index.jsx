import { Fragment, useMemo } from 'react';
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
} from './styles';

import Title from '../../../../../components/common/Title';
import Loader from '../../../../../components/common/Loader';
import WidgetEmptyState from '../../../../../components/common/WidgetEmptyState';

import {
  getOverviewWidget,
  constructSections,
  getTimelineWidget
} from './helpers';
import { useFetchPredictiveAnalyticsWidgetData } from '../../../../../api/predictiveAnalytics';
import { buildPayload } from './helpers';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../../../stores/global';
import EmptyStateWithSVG from '../../../components/EmptyStateWithSVG';
import { GLOBAL_FILTER_KEYS } from '../../../../../constants/AppConstants';

const Overview = ({ insight, onSearchTableTextChange, setShouldScrollToTable }) => {
  const {
    metadata,
  } = useGlobalDataStore(
    useShallow((state) => ({
      metadata: state.metadata,
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const overviewWidget = useMemo(() => {
    if (!metadata?.apiDashboards || !insight) return null
    return getOverviewWidget({ dashboards: metadata?.apiDashboards, insight })
  }, [metadata?.apiDashboards, insight])

  const timelineWidget = useMemo(() => {
    if (!metadata?.apiDashboards || !insight) return null
    return getTimelineWidget({ dashboards: metadata?.apiDashboards })
  })

  const sections = useMemo(() => {
    if (!insight) return []
    return constructSections({ insight, onSearchTableTextChange, setShouldScrollToTable })
  }, [insight, onSearchTableTextChange, setShouldScrollToTable])

  const {
    data: { data: { data: analytics = [] } = {} } = {},
    isLoading: isDetailedInsightsLoading
  } =
    useFetchPredictiveAnalyticsWidgetData(buildPayload({
      widgetId: overviewWidget?.widgetId,
      filters: {
        insightId: insight.ID,
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      }
    }));

  const {
    data: { data: { data: timeline = [] } = {} } = {},
    isLoading: isTimelineLoading
  } =
    useFetchPredictiveAnalyticsWidgetData(buildPayload({
      widgetId: timelineWidget?.widgetId,
      filters: {
        insightId: insight.ID,
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
      }
    }));

  return (
    <OverviewContainer>
      {
        (!isDetailedInsightsLoading && !isTimelineLoading && !!analytics?.length) && (
          <OverviewWrapper fullRow={!!overviewWidget?.fullRow}>
            <WidgetContainer fullRow={!!overviewWidget?.fullRow}>
              <overviewWidget.Component data={analytics} config={overviewWidget.config} insight={insight} />
            </WidgetContainer>
            <Sections fullRow={!!overviewWidget?.fullRow}>
              {
                sections?.map((Section, index) => (
                  <Fragment key={index}>
                    {Section}
                  </Fragment>
                ))
              }
            </Sections>
          </OverviewWrapper>
        )
      }
      {
        (!isTimelineLoading && !isDetailedInsightsLoading && !!timeline?.length) && (
          <timelineWidget.Component data={timeline} config={timelineWidget?.config} />
        )
      }
      {
        isDetailedInsightsLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )
      }
      {
        !isDetailedInsightsLoading && !analytics?.length && (
          <EmptyContainer>
            <EmptyStateWithSVG />
          </EmptyContainer>
        )
      }
    </OverviewContainer>
  );
}

export default Overview;