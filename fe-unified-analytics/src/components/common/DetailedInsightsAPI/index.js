import React, { useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import {
  DetailedInsightsAPIContainer,
  FilterContainer,
  LoaderContainer,
  WidgetsContainer
} from './styles';

import FilterWidget from '../../../widgets/Programmatic/FilterWidget';
import HiringFunnelWidget from '../../../widgets/Programmatic/HiringFunnelWidget';
import TableWidget from '../../../widgets/Programmatic/TableWidget';
import Loader from '../Loader';

import { useFetchHiringFunnelData } from '../../../api/detailedInsights';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../stores/global';
import { buildFilterPayload, buildHiringFunnelTableData, buildPayload, getLookerFilterWithoutDashboardId, processHiringFunnelData } from './helpers';
import { useFetchFilterDataViewMore } from '../../../api/common';
import { HIRING_FUNNEL_CONFIG_VIEW_MORE, HIRING_FUNNEL_TABLE_CONFIG } from '../../../configs/Programmatic/HiringFunnel';
import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import { parseFilterExpressions } from '../../../utils/helpers';

const DetailedInsightsAPI = ({
  dbDetails,
  advancedFilters,
  advancedFilterOptions
}) => {
  const [selectedFilters, setSelectedFilters] = useState({})

  const {
    models,
    dashboards
  } = useGlobalDataStore(
    useShallow((state) => ({
      models: state.models,
      dashboards: state.dashboards
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const combinedFilters = useMemo(() => {
    if (!Object.keys(selectedFilters).length) return null
    const dashboardId = dashboards?.[dbDetails?.dashboardKey]?.id
    const advFilters = advancedFilters?.reduce(
      (acc, item) => ({
        ...acc,
        ...parseFilterExpressions(item, advancedFilterOptions),
      }),
      {}
    );
    const filters = {
      ...getLookerFilterWithoutDashboardId(globalFilters),
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId,
      ...advFilters,
      ...selectedFilters,
    };
    return filters;
  }, [
    advancedFilters,
    advancedFilterOptions,
    globalFilters,
    dashboards,
    dbDetails,
    selectedFilters
  ])

  const {
    data: { data: filterDataRes = [] } = {},
    isLoading: isFilterDataLoading
  } = useFetchFilterDataViewMore(
    buildFilterPayload({ filters: globalFilters, models }),
    { ...globalFilters }
  )

  const {
    data: { data: hiringFunnelRes = [] } = {},
    isLoading: isHiringFunnelLoading,
    status: hiringFunnelStatus
  } = useFetchHiringFunnelData(
    buildPayload({ filters: combinedFilters, models, config: dbDetails?.filtersConfig }),
    combinedFilters
  );

  const filterData = useMemo(() => {
    if (!!filterDataRes && Array.isArray(filterDataRes)) {
      const filterData = filterDataRes.filter(
        (filterDataValue) => !!filterDataValue?.["filter_data.attributes"]
      );
      return filterData;
    }
    return []
  }, [filterDataRes])

  const hiringFunnelData = useMemo(() => {
    if (!!hiringFunnelRes && Array.isArray(hiringFunnelRes)) {
      return processHiringFunnelData(hiringFunnelRes, HIRING_FUNNEL_CONFIG_VIEW_MORE);
    }
    return []
  }, [hiringFunnelRes])

  const hiringFunnelTableData = useMemo(() => {
    if (!!hiringFunnelRes && Array.isArray(hiringFunnelRes)) {
      return buildHiringFunnelTableData(hiringFunnelRes, HIRING_FUNNEL_TABLE_CONFIG);
    }
    return []
  }, [hiringFunnelRes])

  const onFilterChange = (filters) => {
    console.log("on filter change", filters)
    setSelectedFilters((sf) => ({
      ...sf,
      ...filters,
    }));
  };

  return (
    <DetailedInsightsAPIContainer>
      <FilterContainer
        screenWidth={window.innerWidth}
        setupDone={!isFilterDataLoading}
      >
        {!!filterData && !isFilterDataLoading && (
          <FilterWidget
            data={filterData}
            config={dbDetails?.filtersConfig}
            onFilterChange={onFilterChange}
            dashboardKey={dbDetails?.dashboardKey}
            widgetTitle={dbDetails?.title}
          />
        )}
        {
          isFilterDataLoading && (
            <LoaderContainer>
              <Loader size="small" />
            </LoaderContainer>
          )
        }
      </FilterContainer>
      <WidgetsContainer
        screenWidth={window.innerWidth}
      >
        {
          (hiringFunnelStatus !== "success") && (
            <LoaderContainer>
              <Loader size="medium" />
            </LoaderContainer>
          )
        }
        {
          (hiringFunnelStatus === "success" && !!hiringFunnelData) && (
            <HiringFunnelWidget
              data={hiringFunnelData}
              config={HIRING_FUNNEL_CONFIG_VIEW_MORE}
            />
          )
        }
        {
          (hiringFunnelStatus === "success" && !!hiringFunnelTableData) && (
            <TableWidget
              data={hiringFunnelTableData}
              config={HIRING_FUNNEL_TABLE_CONFIG}
            />
          )
        }
      </WidgetsContainer>
    </DetailedInsightsAPIContainer>
  );
}

export default DetailedInsightsAPI;
