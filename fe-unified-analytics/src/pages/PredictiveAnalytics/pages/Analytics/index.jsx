import { useState, useMemo } from "react";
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
import AdvancedFilters from "../../components/AdvancedFilters";
import Loader from "../../../../components/common/Loader";

import {
  WIDGETS,
  buildPayload,
  getAdvancedFilterOptions,
  getOrderedWidgets,
} from "./helpers";
import { parseData } from "./dataParsers";
import data from "../../predictions_v2.csv";
import sourcerData from "../../predictions_with_source_v2.csv";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import { parseFilterExpressions } from "../../../../utils/helpers";
import { useFetchPredictiveAnalyticsWidgetsData } from "../../../../api/predictiveAnalytics";

const Analytics = ({ onDetailedInsights }) => {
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
  const [source, setSource] = useState("Sponsored");

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions()
  }, [])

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

    const combined = advancedFilters
      ?.map((item) => ({
        ...item,
        ...advancedFilterOptions.find((i) => i.name === item.key),
      }))
      ?.reduce(
        (acc, item) => ({
          ...acc,
          ...parseFilterExpressions(item, advancedFilterOptions),
        }),
        {}
      );

    return {
      ...filters,
      date: dateGlobal,
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
      ...combined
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

  const Load = (flex = "1", key) => (
    <LoadingContainer style={{ flex }} key={key}>
      <WidgetLoader />
    </LoadingContainer>
  )

  return (
    <AnalyticsContainer>
      <FiltersContainer>
        <AdvancedFilters
          filters={advancedFilterOptions}
          data={data}
          sourcerData={sourcerData}
          className="PredictiveAnalyticsFilters"
          disabled={false}
          value={advancedFilters}
          fetchSuggestionsFromParent={false}
          onChange={setAdvancedFilters}
        />
      </FiltersContainer>
      <ContentContainer>
        {
          (!isLoading && !!WIDGETS?.length) && (
            <>
              <FirstRow>
                <FirstRowCol0>
                  <FirstRow00>
                    {
                      WIDGETS?.[0]?.slice(0, 2)?.map(widget => (
                        loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                          <SkeletonContainer style={{ flex: widget.widgetPosition.width, maxHeight: '250px', minHeight: '250px' }} key={widget.widgetId}>
                            <widget.Component
                              data={parseData(widget.widgetId, combinedFilters)}
                              config={widget.config}
                            />
                          </SkeletonContainer>
                        )
                      ))
                    }
                  </FirstRow00>
                  {
                    WIDGETS?.[0]?.slice(2, 3)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width, minHeight: '300px' }} key={widget.widgetId}>
                          <widget.Component
                            data={parseData(widget.widgetId, combinedFilters)}
                            config={widget.config}
                            onDetailedInsights={onDetailedInsights}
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
                    WIDGETS?.[0]?.slice(3)?.map(widget => (
                      loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                        <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                          <widget.Component
                            data={parseData(widget.widgetId, combinedFilters)}
                            config={widget.config}
                          />
                        </SkeletonContainer>
                      )
                    ))
                  }
                </FirstRowCol1>
              </FirstRow>
              {
                !!WIDGETS?.slice(1)?.length && WIDGETS.slice(1).map((row, index) => (
                  <Row key={row[0]?.widgetId} index={index}>
                    {
                      row.map(widget => (
                        loaders[widget.widgetId] ? Load(widget.widgetPosition.width, widget.widgetId) : (
                          <SkeletonContainer style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
                            <widget.Component
                              data={parseData(widget.widgetId, combinedFilters, source)}
                              config={widget.config}
                              onSourceChange={setSource}
                              source={source}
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