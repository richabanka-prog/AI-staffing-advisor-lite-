import {
  endOfMonth,
  endOfWeek,
  isAfter,
  isSameDay,
  parse,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  AnalyticsContainer,
  ContentContainer,
  EmptyContainer,
  FiltersContainer,
  Row,
} from "./styles";

import Datepicker from "../../../../components/common/Datepicker";
import Loader from "../../../../components/common/Loader";
import WidgetLoader from "../../../../components/common/WidgetLoader";
import WidgetSkeleton from "../../../../components/common/WidgetSkeleton";
import AdvancedFilters from "../../components/AdvancedFilters";
import SourceAndFunnelWidget from "../../../../widgets/PredictiveAnalytics/analytics/SourceAndFunnel";

import {
  buildDateRangePayload,
  buildPayload,
  buildSuggestionsPayload,
  getAdvancedFilterOptions,
  getAdvancedFilterSections,
  getLocalFilters,
  getOrderedWidgets,
  getWidgetConfigBasedOnDate,
} from "./helpers";

import {
  useFetchPredictiveAnalyticsDateRange,
  useFetchPredictiveAnalyticsSuggestions,
  useFetchPredictiveAnalyticsSuggestionsV2,
} from "../../../../api/predictiveAnalytics";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../stores/global";
import { formatDate, parseDateToCurrentTimezone } from "../../../../utils/dateHelpers";
import Mixpanel from "../../../../services/MixPanel";
import { useFetchWidgetsData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { getDashboardIdForProduct } from "../../../../utils/helpers";

const Analytics = ({ advancedFilters, onAdvancedFiltersChange, onOrderClick }) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { hierarchy, products, dashboards, weekStart } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      dashboards: state.dashboards,
      products: state.products,
      weekStart: state.weekStart,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [localFilters, setLocalFilters] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [dateRange, setDateRange] = useState(null);

  const {
    data: {
      data: { main: widgetList = [], managerDashboard = [], recruiterDashboard = [] } = {},
    } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  const filterCatalogWidgetId = useMemo(() => {
    const allWidgets = [...widgetList, ...managerDashboard, ...recruiterDashboard];
    return allWidgets?.find((w) =>
      w.widgetId?.startsWith("predictive_analytics_filter_value_catalog")
    )?.widgetId;
  }, [widgetList, managerDashboard, recruiterDashboard]);

  const filterCatalogPayload = useMemo(() => {
    if (!filterCatalogWidgetId || !globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return null;
    return {
      filters: {
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
      },
    };
  }, [filterCatalogWidgetId, globalFilters]);

  const { data: { data: filterCatalog = {} } = {} } = useFetchPredictiveAnalyticsSuggestionsV2(
    filterCatalogPayload,
    { widgetId: filterCatalogWidgetId }
  );

  const analyticsIssueOptions = useMemo(() => {
    const raw = filterCatalog?.data?.[0]?.analytics_table_issues;
    if (!raw) return [];
    try {
      const issues = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (!Array.isArray(issues)) return [];
      return issues.map((str) => ({ key: str, label: str }));
    } catch {
      return [];
    }
  }, [filterCatalog]);

  const { data: { data: suggestions = {} } = {} } = useFetchPredictiveAnalyticsSuggestions(
    buildSuggestionsPayload({ filters: globalFilters, advancedFilters })
  );

  const { data: { data: allSuggestions = {} } = {} } = useFetchPredictiveAnalyticsSuggestions(
    buildSuggestionsPayload({ filters: globalFilters })
  );

  const {
    data: { data: { data: clientDateRange = [] } = {} } = {},
    isPending: isDateRangeLoading,
  } = useFetchPredictiveAnalyticsDateRange(buildDateRangePayload({ filters: globalFilters }));

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions({ suggestions, allSuggestions, advancedFilters });
  }, [JSON.stringify(suggestions), JSON.stringify(allSuggestions), advancedFilters]);

  const advancedFilterSections = useMemo(() => {
    return getAdvancedFilterSections({ advancedFilters });
  }, [advancedFilters]);

  const combinedFilters = useMemo(() => {
    if (!localFilters) return null;
    let useOldNewTable = "OLD";
    const date = globalFilters[GLOBAL_FILTER_KEYS.DATE];
    const startDate = parseDateToCurrentTimezone(date?.split(" ")?.[0] || "");
    if (!!startDate) {
      const threeMonthsAgo = startOfMonth(subMonths(new Date(), 3));
      if (isSameDay(startDate, threeMonthsAgo) || isAfter(startDate, threeMonthsAgo)) {
        useOldNewTable = "NEW";
      }
    }

    const combined = advancedFilters?.reduce(
      (acc, item) => ({
        ...acc,
        [item.field]: item.value.replaceAll(",", "^,"),
      }),
      {}
    );

    const maxDate = parseDateToCurrentTimezone(clientDateRange[0]?.["Max Date"]);
    const upToDateParam =
      isSameDay(maxDate, selectedDate[0]) && isSameDay(maxDate, selectedDate[1]) ? "yes" : "no";

    return {
      ...globalFilters,
      upToDateParam,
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
    selectedDate,
    JSON.stringify(clientDateRange),
  ]);

  const isLoading = !products?.length || !hierarchy;

  const widgets = useMemo(() => {
    if (!widgetList?.length) return [];
    const widgetMap = getOrderedWidgets(widgetList);
    return widgetMap;
  }, [JSON.stringify(widgetList)]);

  const reportsWidgetId = useMemo(() => {
    return (
      widgetList?.find((w) =>
        w?.widgetId?.startsWith("predictive_analytics_job_performance_table_reports")
      )?.widgetId || ""
    );
  }, [widgetList]);

  const configs = useMemo(() => {
    if (!widgets?.length) return [];
    const widgetsConfig = widgets
      ?.flatMap((row) => row)
      ?.reduce((acc, widget) => ({ ...acc, [widget.widgetId]: widget.config }), {});

    return widgetsConfig;
  }, [widgets]);

  const apiResponse = useFetchWidgetsData(
    buildPayload({
      filters: combinedFilters,
      advancedFilterOptions: advancedFilterOptions?.filter((item) => ({ field: item.field })),
      widgets: widgets?.flatMap((row) => row),
      enabled: !isLoading && !!combinedFilters,
    })
  );

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      // BreakdownTable manages its own loading — always mount it immediately
      if (widgetId?.startsWith("predictive_analytics_job_performance_table")) {
        return { ...acc, [widgetId]: false };
      }
      const isLoading = apiResponse[index]?.isPending || apiResponse[index]?.isIdle;
      return { ...acc, [widgetId]: !!isLoading };
    }, {});
    return widgetLoaders;
  }, [apiResponse, widgets]);

  const widgetDataMap = useMemo(() => {
    if (!widgets?.length) return [];
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetData = allWidgets.reduce((acc, { widgetId }, index) => {
      const data = apiResponse[index]?.data;
      if (!data) return { ...acc, [widgetId]: [] };
      return { ...acc, [widgetId]: data?.data?.data || [] };
    }, {});
    return widgetData;
  }, [apiResponse, widgets]);

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {});
      setLocalFilters((lf) => ({ ...lf, ...final }));
    } else {
      setLocalFilters((lf) => ({
        ...lf,
        [filters.field]: filters.value,
      }));
    }
  };

  const onDateChange = (date, option) => {
    let toEndDate = date;
    if (option.key === "this month") {
      const start = startOfMonth(new Date());
      const end = endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "week") {
      const THIS_WEEK = `${formatDate(
        startOfWeek(new Date(), { weekStartsOn: weekStart }),
        "start"
      )} to ${formatDate(new Date(), "end")}`;

      if (date === THIS_WEEK) {
        toEndDate = `${formatDate(
          startOfWeek(new Date(), { weekStartsOn: weekStart }),
          "start"
        )} to ${formatDate(endOfWeek(new Date(), { weekStartsOn: weekStart }), "end")}`;
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [GLOBAL_FILTER_KEYS.DATE]: date,
      [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: toEndDate,
    });
    Mixpanel.trackEvent("PA Date Filter Applied", {
      "Screen name": "PA Analytics",
      "Selected Timeframe": date,
    });
  };

  useEffect(() => {
    if (!!widgets?.length) {
      setLocalFilters((lf) => (!lf ? getLocalFilters() : lf));
    }
  }, [JSON.stringify(widgets)]);

  useEffect(() => {
    if (!!globalFilters) {
      const { [GLOBAL_FILTER_KEYS.DATE]: date } = globalFilters;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
    }
  }, [globalFilters]);

  useEffect(() => {
    if (!!clientDateRange?.length) {
      setDateRange([clientDateRange[0]?.["Min Date"], clientDateRange[0]?.["Max Date"]]);
    }
  }, [JSON.stringify(clientDateRange)]);

  useEffect(() => {
    const doesSourceExist = advancedFilters?.find((filter) => filter.field === "sourceType");
    if (!!doesSourceExist) {
      setLocalFilters((lf) => ({ ...lf, sourceAndFunnelSourceType: doesSourceExist.value }));
    }
  }, [advancedFilters]);

  useEffect(() => {
    Mixpanel.trackEvent("PA Analytics Page Opened");
  }, []);

  const sourceAndFunnelWidget = useMemo(() => {
    const sourceWidget = widgets[3]?.find((widget) =>
      widget.widgetId.startsWith("predictive_analytics_source_performance")
    );
    const funnelWidget = widgets[3]?.find((widget) =>
      widget.widgetId.startsWith("predictive_analytics_hiring_funnel")
    );

    if (!sourceWidget || !funnelWidget) return null;

    const dataSource = widgetDataMap[sourceWidget.widgetId] || [];
    const dataFunnel = widgetDataMap[funnelWidget.widgetId] || [];
    const configSource = configs[sourceWidget.widgetId];
    const configFunnel = configs[funnelWidget.widgetId];

    return (
      <SourceAndFunnelWidget
        dataSource={dataSource}
        dataFunnel={dataFunnel}
        configSource={configSource}
        configFunnel={configFunnel}
        filters={
          !!sourceWidget?.buildFilterProps
            ? sourceWidget?.buildFilterProps({
                filters: combinedFilters,
                config: configs[sourceWidget.widgetId],
              })
            : null
        }
        onFilterChange={handleFilterChange}
      />
    );
  }, [widgets, widgetDataMap, configs, combinedFilters, handleFilterChange]);

  return (
    <AnalyticsContainer>
      <FiltersContainer>
        <AdvancedFilters
          filters={advancedFilterOptions}
          sections={advancedFilterSections}
          disabled={false}
          value={advancedFilters}
          onChange={onAdvancedFiltersChange}
          sectionView={true}
        />
        <Datepicker
          selected={selectedDate}
          className="Predictive__Datepicker"
          showLatestOption={true}
          disabled={Object.values(loaders).some((loader) => !!loader)}
          minDate={parseDateToCurrentTimezone(dateRange?.[0])}
          maxDate={parseDateToCurrentTimezone(dateRange?.[1])}
          onChange={onDateChange}
        />
      </FiltersContainer>
      <ContentContainer>
        {!isLoading && !!widgets?.length && (
          <>
            {!!widgets?.length &&
              [...widgets.slice(0, 3)].map((row, index) => (
                <Row key={row[0]?.widgetId} index={index}>
                  {row.map((widget) =>
                    loaders[widget.widgetId] ? (
                      <WidgetLoader
                        style={{ flex: widget.widgetPosition.width }}
                        key={widget.widgetId}
                      />
                    ) : (
                      <WidgetSkeleton
                        style={{ flex: widget.widgetPosition.width }}
                        key={widget.widgetId}
                      >
                        <widget.Component
                          data={widgetDataMap[widget.widgetId]}
                          config={getWidgetConfigBasedOnDate(
                            configs[widget.widgetId],
                            selectedDate,
                            clientDateRange
                          )}
                          filters={
                            !!widget?.buildFilterProps
                              ? widget?.buildFilterProps({
                                  filters: combinedFilters,
                                  config: configs[widget.widgetId],
                                })
                              : null
                          }
                          onFilterChange={handleFilterChange}
                          advancedFilters={advancedFilters}
                          advancedFiltersOptions={advancedFilterOptions}
                          combinedFilters={combinedFilters}
                          onOrderClick={onOrderClick}
                          issueOptions={analyticsIssueOptions}
                        />
                      </WidgetSkeleton>
                    )
                  )}
                </Row>
              ))}
            {!!widgets[3]?.length && (
              <Row>
                {widgets[3]?.some((widget) => loaders[widget.widgetId]) ? (
                  <WidgetLoader style={{ flex: "1" }} key="source-funnel-combined" />
                ) : (
                  <WidgetSkeleton style={{ flex: "1" }} key="source-funnel-combined">
                    {sourceAndFunnelWidget}
                  </WidgetSkeleton>
                )}
              </Row>
            )}
            {!!widgets?.length &&
              [...widgets.slice(4)]?.map((row, index) => (
                <Row key={row[0]?.widgetId} index={index}>
                  {row.map((widget) =>
                    loaders[widget.widgetId] ? (
                      <WidgetLoader
                        style={{ flex: widget.widgetPosition.width }}
                        key={widget.widgetId}
                      />
                    ) : (
                      <WidgetSkeleton
                        style={{ flex: widget.widgetPosition.width }}
                        key={widget.widgetId}
                      >
                        <widget.Component
                          data={widgetDataMap[widget.widgetId]}
                          config={getWidgetConfigBasedOnDate(
                            configs[widget.widgetId],
                            selectedDate,
                            clientDateRange
                          )}
                          filters={
                            !!widget?.buildFilterProps
                              ? widget?.buildFilterProps({
                                  filters: combinedFilters,
                                  config: configs[widget.widgetId],
                                })
                              : null
                          }
                          onFilterChange={handleFilterChange}
                          advancedFilters={advancedFilters}
                          advancedFiltersOptions={advancedFilterOptions}
                          combinedFilters={combinedFilters}
                          widgetId={widget.widgetId}
                          reportsWidgetId={reportsWidgetId}
                          onOrderClick={onOrderClick}
                          issueOptions={analyticsIssueOptions}
                        />
                      </WidgetSkeleton>
                    )
                  )}
                </Row>
              ))}
          </>
        )}
        {isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
      </ContentContainer>
    </AnalyticsContainer>
  );
};

export default Analytics;
