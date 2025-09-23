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
  Col0,
  Col1,
  SkeletonContainer,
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
import Mixpanel from "../../../../services/MixPanel";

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
    const {
      [LOOKER_FILTER_KEYS.DATE]: dateGlobal,
      [LOOKER_FILTER_KEYS.DATE_PROJECTED_SPEND]: dateProjectedSpendGlobal,
      ...filters
    } = globalFilters

    return {
      ...filters,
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
    const widgetMap = getOrderedWidgets(widgetList)
    return widgetMap
  }, [apiDashboards])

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

  useEffect(() => {
    Mixpanel.trackEvent("PA Overview Page Opened");
  }, []);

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
              <Col0
                style={{ maxHeight: "calc(155vh + 5rem)" }}
              >
                <FirstRow>
                  {
                    widgets?.[0]?.slice(2, 4)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId, { minHeight: '300px' }) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width, minHeight: "300px" }} key={widget.widgetId}>
                          <widget.Component
                            data={widgetDataMap[widget.widgetId]}
                            config={configs[widget.widgetId]}
                          />
                        </SkeletonContainer>
                      )
                    ))
                  }
                </FirstRow>
                <Row>
                  {
                    widgets?.[0]?.slice(1, 2)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId, { minHeight: '600px' }) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width, minHeight: '500px' }} key={widget.widgetId}>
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
                </Row>
                <Row>
                  {
                    widgets?.[0]?.slice(0, 1)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId, { minHeight: '600px' }) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width, minHeight: '500px' }} key={widget.widgetId}>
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
                </Row>
              </Col0>
              <Col1
                style={{ maxHeight: "1400px" }}
              >
                <Row
                  // style={{ height: "50%" }}
                  style={{ maxHeight: "650px" }}
                >
                  {
                    widgets?.[0]?.slice(4)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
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
                </Row>
                <Row
                  style={{ maxHeight: "680px" }}
                // style={{ height: "50%" }}
                >
                  {
                    widgets?.[1]?.map(widget => (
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
              </Col1>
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
    </OverviewContainer >
  );
}

export default Overview;