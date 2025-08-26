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
import ProgressBarList from '../../../../../components/common/ProgressBarList';
import WidgetEmptyState from '../../../../../components/common/WidgetEmptyState';

import {
  getOverviewWidget,
  constructSections,
  getTimelineWidget
} from './helpers';
import { useFetchPredictiveAnalyticsWidgetData } from '../../../../../api/predictiveAnalytics';
import { buildPayload } from './helpers';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../../../stores/global';
import { LOOKER_FILTER_KEYS } from '../../../../../constants/AppConstants';

const Overview = ({ insight, onSearchTableTextChange, setShouldScrollToTable }) => {
  const {
    apiDashboards,
  } = useGlobalDataStore(
    useShallow((state) => ({
      apiDashboards: state.apiDashboards,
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
    if (!apiDashboards || !insight) return null
    return getOverviewWidget({ dashboards: apiDashboards, insight })
  }, [apiDashboards, insight])

  const timelineWidget = useMemo(() => {
    if (!apiDashboards || !insight) return null
    return getTimelineWidget({ dashboards: apiDashboards })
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
        entityId: insight.ID,
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]: globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.CLIENT_ID]: globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID],
      }
    }));

  const {
    data: { data: { data: timeline = [] } = {} } = {},
    isLoading: isTimelineLoading
  } =
    useFetchPredictiveAnalyticsWidgetData(buildPayload({
      widgetId: timelineWidget?.widgetId,
      filters: {
        entityId: insight.ID,
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]: globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
        [LOOKER_FILTER_KEYS.CLIENT_ID]: globalFilters[LOOKER_FILTER_KEYS.CLIENT_ID],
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
            <WidgetEmptyState />
          </EmptyContainer>
        )
      }
    </OverviewContainer>
  );
}

export default Overview;