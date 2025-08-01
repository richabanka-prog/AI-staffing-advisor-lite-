import { useMemo } from 'react';
import { useShallow } from "zustand/react/shallow";

import {
  OverviewContainer,
  Section,
  SectionHeader,
  SectionBody,
  WidgetContainer,
  Sections,
  EmptyContainer,
} from './styles';

import Title from '../../../../../components/common/Title';
import Loader from '../../../../../components/common/Loader';
import ProgressBarList from '../../../../../components/common/ProgressBarList';
import WidgetEmptyState from '../../../../../components/common/WidgetEmptyState';

import {
  getOverviewWidget,
  constructEntityProgressBarList,
  constructCategoriesProgressBarList
} from './helpers';
import { useFetchPredictiveAnalyticsWidgetData } from '../../../../../api/predictiveAnalytics';
import { buildPayload } from './helpers';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../../../stores/global';
import { LOOKER_FILTER_KEYS } from '../../../../../constants/AppConstants';

const Overview = ({ insight }) => {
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

  const {
    data: { data: { data: analytics = [] } = {} } = {},
    isLoading: isDetailedInsightsLoading
  } =
    useFetchPredictiveAnalyticsWidgetData(buildPayload({
      widgetId: overviewWidget?.widgetId,
      filters: {
        entityId: insight.ID,
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]: globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      }
    }));

  const entityProgressList = useMemo(() => {
    if (!insight) return []
    return constructEntityProgressBarList({ insight })
  }, [insight])

  const categoriesProgressList = useMemo(() => {
    if (!insight) return []
    return constructCategoriesProgressBarList({ insight })
  }, [insight])

  return (
    <OverviewContainer fullRow={!!overviewWidget?.fullRow}>
      {
        !isDetailedInsightsLoading && !!analytics?.length && (
          <>
            <WidgetContainer fullRow={!!overviewWidget?.fullRow}>
              <overviewWidget.Component data={analytics} config={overviewWidget.config} />
            </WidgetContainer>
            <Sections fullRow={!!overviewWidget?.fullRow}>
              <Section>
                <SectionHeader>
                  <Title text={`Quick wins jobs by ${insight.Category === "client" ? "cost center" : "client"}`} />
                </SectionHeader>
                <SectionBody>
                  <ProgressBarList data={entityProgressList} />
                </SectionBody>
              </Section>
              <Section>
                <SectionHeader>
                  <Title text="Quick wins jobs by categories" />
                </SectionHeader>
                <SectionBody>
                  <ProgressBarList data={categoriesProgressList} />
                </SectionBody>
              </Section>
            </Sections>
          </>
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