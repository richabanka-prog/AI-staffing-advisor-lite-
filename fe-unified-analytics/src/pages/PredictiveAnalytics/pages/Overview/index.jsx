import { useState, useMemo, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import {
  OverviewContainer,
  Row,
  FirstRow,
  FirstRowCol0,
  FirstRowCol1,
  FirstRow00,
  SkeletonContainer,
  FiltersContainer,
  LoadingContainer,
  ContentContainer,
  EmptyContainer,
} from "./styles";

import WidgetLoader from "../../../../components/common/WidgetLoader";
import Loader from "../../../../components/common/Loader";

import {
  buildPayload,
  getLocalFilters,
  getOrderedWidgets,
} from "./helpers";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import { useFetchPredictiveAnalyticsWidgetsData } from "../../../../api/predictiveAnalytics";

const Overview = ({
  onDetailedInsights,
  onFilterChange
}) => {
  const {
    hierarchy,
    products,
    apiDashboards,
    weekStart,
  } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      apiDashboards: state.apiDashboards,
      weekStart: state.weekStart,
    }))
  );

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null)

  const combinedFilters = useMemo(() => {
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...filters } = globalFilters

    return {
      ...filters,
      date: "last 6 months",
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
    };
  }, [
    globalFilters,
    localFilters,
    weekStart,
  ]);

  const isLoading = !products?.length || !hierarchy;

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.predictiveAnalytics?.overview || []
    const widgetMap = getOrderedWidgets(widgetList, localFilters?.healthType)
    return widgetMap
  }, [apiDashboards, localFilters?.healthType])

  const configs = useMemo(() => {
    if (!widgets?.length) return []
    const widgetsConfig = widgets
      ?.flatMap(row => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {})

    return widgetsConfig
  }, [widgets])

  const apiResponse = useFetchPredictiveAnalyticsWidgetsData(buildPayload({
    filters: combinedFilters,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading,
  }));

  const loaders = useMemo(() => {
    if (!widgets?.length) return {}
    const allWidgets = widgets?.flatMap(row => row)
    const widgetLoaders = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const isLoading = apiResponse[index]?.isLoading || apiResponse[index]?.isIdle
        return { ...acc, [widgetId]: !!isLoading }
      }, {})
    return widgetLoaders
  }, [apiResponse, widgets])

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return []
    const allWidgets = widgets?.flatMap(row => row)
    const widgetData = allWidgets
      .reduce((acc, { widgetId }, index) => {
        const data = apiResponse[index]?.data
        if (!data) return { ...acc, [widgetId]: [] }
        return { ...acc, [widgetId]: data?.data?.data || [] }
      }, {})
    return widgetData
  }, [apiResponse, widgets])

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {})
      setLocalFilters(lf => ({ ...lf, ...final }))
    } else {
      setLocalFilters(lf => ({
        ...lf,
        [filters.field]: filters.value
      }))
    }
  }

  useEffect(() => {
    if (!!apiDashboards?.predictiveAnalytics?.main?.length) {
      setLocalFilters(lf => !lf ? getLocalFilters(apiDashboards) : lf)
    }
  }, [apiDashboards])

  const Load = (flex = "1", key, styles = {}) => (
    <LoadingContainer style={{ flex, ...styles }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <OverviewContainer>
      <ContentContainer>
        {
          (!isLoading && !!widgets?.length) && (
            <>
              <FirstRow>
                <FirstRowCol0>
                  <FirstRow00>
                    {
                      widgets?.[0]?.slice(1, 3)?.map(widget => (
                        loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId, { minHeight: '250px' }) : (
                          <SkeletonContainer style={{ flex: widget.widgetPosition.width, maxHeight: '250px', minHeight: '250px' }} key={widget.widgetId}>
                            <widget.Component
                              data={widgetDataMap[widget.widgetId]}
                              config={configs[widget.widgetId]}
                            />
                          </SkeletonContainer>
                        )
                      ))
                    }
                  </FirstRow00>
                  {
                    widgets?.[0]?.slice(0, 1)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId, { minHeight: '300px' }) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width, minHeight: '300px' }} key={widget.widgetId}>
                          <widget.Component
                            data={widgetDataMap[widget.widgetId]}
                            config={configs[widget.widgetId]}
                            filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId] }) : null}
                            onFilterChange={handleFilterChange}
                            onGlobalFilterChange={onFilterChange}
                          />
                        </SkeletonContainer>
                      )
                    ))
                  }
                </FirstRowCol0>
                <FirstRowCol1
                  style={{ maxHeight: '875px' }}
                >
                  {
                    widgets?.[0]?.slice(3)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId, { minHeight: '875px' }) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                          <widget.Component
                            data={widgetDataMap[widget.widgetId]}
                            config={configs[widget.widgetId]}
                            onFilterChange={onFilterChange}
                          />
                        </SkeletonContainer>
                      )
                    ))
                  }
                </FirstRowCol1>
              </FirstRow>
              {
                !!widgets?.length && widgets.slice(1).map((row, index) => (
                  <Row key={row[0]?.widgetId} index={index}>
                    {
                      row.map(widget => (
                        loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                          <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                            <widget.Component
                              data={widgetDataMap[widget.widgetId]}
                              config={configs[widget.widgetId]}
                              onDetailedInsights={onDetailedInsights}
                            />
                          </SkeletonContainer>
                        )
                      ))
                    }
                  </Row>
                ))
              }
            </>
          )
        }
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </OverviewContainer>
  );
}

export default Overview;