import { useState, useMemo, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  isAfter,
  isSameDay,
  startOfMonth,
  subMonths
} from "date-fns";

import {
  AnalyticsContainer,
  Row,
  SkeletonContainer,
  FiltersContainer,
  LoadingContainer,
  ContentContainer,
  EmptyContainer,
} from "./styles";

import WidgetLoader from "../../../../components/common/WidgetLoader";
import AdvancedFilters from "../../components/AdvancedFilters";
import Loader from "../../../../components/common/Loader";

import {
  buildPayload,
  getAdvancedFilterOptions,
  getLocalFilters,
  getOrderedWidgets,
  buildSuggestionsPayload,
  getAdvancedFilterSections,
} from "./helpers";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import { useFetchPredictiveAnalyticsWidgetsData, useFetchPredictiveAnalyticsSuggestions } from "../../../../api/predictiveAnalytics";

const Analytics = ({
  filters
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
  const [advancedFilters, setAdvancedFilters] = useState([]);

  const {
    data: { data: suggestions = [] } = {},
    isLoading: isSuggestionsLoading
  } =
    useFetchPredictiveAnalyticsSuggestions(buildSuggestionsPayload({ filters: globalFilters }));

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(suggestions)
  }, [JSON.stringify(suggestions)])

  const advancedFilterSections = useMemo(() => {
    return getAdvancedFilterSections(suggestions)
  }, [JSON.stringify(suggestions)])

  const combinedFilters = useMemo(() => {
    if (!localFilters) return null
    let useOldNewTable = "OLD"
    const date = globalFilters[LOOKER_FILTER_KEYS.DATE]
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "")
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3))
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW"
      }
    }
    const { [LOOKER_FILTER_KEYS.DATE]: dateGlobal, ...rest } = globalFilters

    const combined = advancedFilters
      ?.reduce(
        (acc, item) => ({
          ...acc,
          [item.field]: item.value,
        }),
        {}
      );

    return {
      ...rest,
      // date: "last 6 months",
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
      ...combined,
    };
  }, [
    globalFilters,
    localFilters,
    weekStart,
    advancedFilters,
    advancedFilterOptions,
  ]);

  const isLoading = !products?.length || !hierarchy;

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.predictiveAnalytics?.main || []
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
    advancedFilterOptions,
    widgets: widgets?.flatMap(row => row),
    enabled: !isLoading && !!combinedFilters,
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
    if (filters) {
      if (!advancedFilterOptions?.length) return
      const keys = Object.keys(filters)
      const values = Object.values(filters)
      const advancedFilters = advancedFilterOptions
        ?.filter(item => keys.includes(item.field) && !!item?.options?.length)
        ?.map(item => {
          const option = item.options?.find(option => values.includes(option.id))
          return {
            key: item.name,
            matcher: "is",
            value: option?.name,
            field: item.field,
            label: option?.label || option?.name.toLocaleLowerCase()
          }
        })
      setAdvancedFilters(advancedFilters)
    }
  }, [filters, advancedFilterOptions])

  const Load = (flex = "1", key, styles = {}) => (
    <LoadingContainer style={{ flex, ...styles }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <AnalyticsContainer>
      <FiltersContainer>
        <AdvancedFilters
          filters={advancedFilterOptions}
          sections={advancedFilterSections}
          disabled={false}
          value={advancedFilters}
          fetchSuggestionsFromParent={false}
          onChange={setAdvancedFilters}
          sectionView={false}
        />
      </FiltersContainer>
      <ContentContainer>
        {
          (!isLoading && !!widgets?.length) && (
            <>
              {
                !!widgets?.length && widgets.map((row, index) => (
                  <Row key={row[0]?.widgetId} index={index}>
                    {
                      row.map(widget => (
                        loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                          <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                            <widget.Component
                              data={widgetDataMap[widget.widgetId]}
                              config={configs[widget.widgetId]}
                              filters={!!widget?.buildFilterProps ? widget?.buildFilterProps({ filters: combinedFilters, config: configs[widget.widgetId] }) : null}
                              onFilterChange={handleFilterChange}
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
    </AnalyticsContainer>
  );
}

export default Analytics;