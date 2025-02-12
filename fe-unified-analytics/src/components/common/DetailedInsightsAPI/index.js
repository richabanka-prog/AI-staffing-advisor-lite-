import React, { useEffect, useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import {
  DetailedInsightsAPIContainer,
  FilterContainer,
  LoaderContainer,
  WidgetsContainer
} from './styles';

import FilterWidget from '../../../widgets/Programmatic/FilterWidget';
import TableWidget from '../../../widgets/Programmatic/TableWidget';
import Loader from '../Loader';

import { useFetchWidgetData } from '../../../api/detailedInsights';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../stores/global';
import {
  buildFilterPayload,
  buildPayload,
  getLookerFilterWithoutDashboardId,
  processWidgetData,
  processTableData,
  CONFIG_MAP
} from './helpers';
import { useFetchFilterDataViewMore } from '../../../api/common';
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
    // if (!Object.keys(selectedFilters).length) return null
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
    buildFilterPayload({ filters: globalFilters, models, dbDetails }),
    { ...globalFilters, dashboardKey: dbDetails?.dashboardKey }
  )

  const {
    data: { data: widgetDataRes = [] } = {},
    status: widgetResponseStatus
  } = useFetchWidgetData(
    buildPayload({ filters: combinedFilters, models, dbDetails }),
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

  const widgetData = useMemo(() => {
    if (!!widgetDataRes && Array.isArray(widgetDataRes)) {
      return processWidgetData({ data: widgetDataRes, dbDetails });
    }
    return []
  }, [widgetDataRes, dbDetails])

  const tableData = useMemo(() => {
    if (!!widgetDataRes && Array.isArray(widgetDataRes)) {
      return processTableData({ data: widgetDataRes, dbDetails });
    }
    return []
  }, [widgetDataRes, dbDetails])

  const filterWidgetFilters = useMemo(() => {
    let filters = null;
    if (!!dbDetails?.filtersConfig?.defaultFilters) {
      filters = dbDetails?.filtersConfig.defaultFilters.map(
        (item) => item.name
      );
    }
    return filters;
  }, [dbDetails?.filtersConfig]);

  const WidgetComponent = useMemo(() => {
    return CONFIG_MAP[dbDetails?.dashboardKey]?.component || null
  }, [dbDetails])

  const widgetAndTableFilters = useMemo(() => {
    if (!dbDetails) return null
    const config = CONFIG_MAP[dbDetails?.dashboardKey].widgetConfig
    if (!config?.filters?.length) return null
    return Object.values(selectedFilters || {})
  }, [dbDetails, selectedFilters])

  const onFilterChange = (filters) => {
    setSelectedFilters((sf) => ({
      ...sf,
      ...filters,
    }));
  };

  useEffect(() => {
    if (!!dbDetails?.filtersConfig?.defaultFilters) {
      const filterKeys = dbDetails.filtersConfig?.filtersToUpdate.map(item => item.name)
      const defaults = dbDetails?.filtersConfig.defaultFilters.map(
        (item) => item.name
      );
      const initFilters = filterKeys.reduce((acc, item, index) => ({
        ...acc,
        [item]: defaults[index]
      }), {})
      setSelectedFilters(initFilters)
    }
  }, [dbDetails])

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
            filters={filterWidgetFilters}
            onFilterChange={onFilterChange}
            dashboardKey={dbDetails?.dashboardKey}
            widgetTitle={dbDetails?.title}
          />
        )}
        {
          (isFilterDataLoading && widgetResponseStatus === "success") && (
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
          (widgetResponseStatus !== "success" && !isFilterDataLoading) && (
            <LoaderContainer>
              <Loader size="medium" />
            </LoaderContainer>
          )
        }
        {
          (widgetResponseStatus === "success" && !!widgetData) && (
            <WidgetComponent
              data={widgetData}
              config={CONFIG_MAP[dbDetails?.dashboardKey]?.widgetConfig}
              filters={widgetAndTableFilters}
              uiConfig={{ width: window.innerWidth }}
            />
          )
        }
        {
          (widgetResponseStatus === "success" && !!tableData) && (
            <TableWidget
              data={tableData}
              config={CONFIG_MAP[dbDetails?.dashboardKey]?.tableConfig}
              filters={widgetAndTableFilters}
            />
          )
        }
      </WidgetsContainer>
      {
        (widgetResponseStatus !== "success" && isFilterDataLoading) && (
          <LoaderContainer>
            <Loader size="medium" />
          </LoaderContainer>
        )
      }
    </DetailedInsightsAPIContainer>
  );
}

export default DetailedInsightsAPI;
