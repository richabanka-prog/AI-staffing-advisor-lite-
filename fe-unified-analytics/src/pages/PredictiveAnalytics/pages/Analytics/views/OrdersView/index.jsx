import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";
import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";
import { Briefcase, TriangleAlert, Calendar, Target } from "lucide-react";

import {
  AnalyticsContainer,
  ContentContainer,
  EmptyContainer,
  HighlightTarget,
  Row,
} from "../../styles";
import { SCROLL_TARGETS } from "../../scrollTargets";
import { useScrollHighlight } from "../../../../../../utils/useScrollHighlight";

import Loader from "../../../../../../components/common/Loader";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";
import WidgetSkeleton from "../../../../../../components/common/WidgetSkeleton";
import SourceAndFunnelWidget from "../../../../../../widgets/PredictiveAnalytics/analytics/SourceAndFunnel";

import { buildPayload, getOrderedWidgets, getWidgetConfigBasedOnDate } from "../../helpers";

import { useFetchPredictiveAnalyticsSuggestionsV2 } from "../../../../../../api/predictiveAnalytics";
import {
  GLOBAL_FILTER_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../../../../../constants/AppConstants";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../../../../../stores/global";
import { parseDateToCurrentTimezone } from "../../../../../../utils/dateHelpers";
import {
  useFetchWidgetData,
  useFetchWidgetsData,
  useFetchWidgetsForDashboard,
} from "../../../../../../api/common";
import { getDashboardIdForProduct } from "../../../../../../utils/helpers";

import KpiTrendCard from "../../components/KpiTrendCard";
import AddFiltersButton from "../../components/AddFiltersButton";
import { getFilterSections } from "../../components/AddFiltersButton/configs";
import ManagerAndTeamCard from "./components/ManagerAndTeamCard";

// Map Row-0 widget ids → KpiTrendCard props (icon, color, value/date keys, format).
// Backend may suffix with `_pre_prod`; we prefix-match.
const KPI_OVERRIDES = [
  {
    prefix: "predictive_analytics_total_active_jobs",
    title: "Total active orders",
    icon: <Briefcase size={18} />,
    iconColor: "#388E3C",
    valueKey: ["Total Active Jobs", "total_active_jobs"],
    dateKey: ["Event Date", "event Date"],
    prevCurrentKey: ["Prev Current", "prev_current"],
    overallKey: "overall_total_active_jobs",
    aggregation: "latest",
  },
  {
    prefix: "predictive_analytics_risky_positions",
    title: "Total risky positions",
    icon: <TriangleAlert size={18} />,
    iconColor: "#D32F2F",
    valueKey: ["Risky Positions", "risky_positions"],
    dateKey: ["Event Date", "event Date"],
    prevCurrentKey: ["Prev Current", "prev_current"],
    overallKey: "overall_risky_positions",
    aggregation: "averageByPhase",
    diffType: "reverse",
  },
  {
    prefix: "predictive_analytics_avg_time_to_fill",
    title: "Average time to Fill",
    icon: <Calendar size={18} />,
    iconColor: "#3D5AFE",
    valueKey: [
      "Average Time to Fill(in days)",
      "Average Time to Fill",
      "Avg Time to Fill",
      "avg_time_to_fill",
    ],
    dateKey: ["Event Date", "event Date"],
    prevCurrentKey: ["Prev Current", "prev_current"],
    overallKey: "overall_avg_time_to_fill",
    aggregation: "averageByPhase",
    diffType: "reverse",
    format: "decimal1",
  },
  {
    prefix: "predictive_analytics_fill_probability",
    title: "Average fill Probability",
    icon: <Target size={18} />,
    iconColor: "#F57C00",
    valueKey: ["Fill Probability", "fill_probability", "Avg Fill Probability"],
    dateKey: ["Event Date", "event Date"],
    prevCurrentKey: ["Prev Current", "prev_current"],
    overallKey: "overall_fill_probability",
    aggregation: "averageByPhase",
    format: "percent",
  },
];

const resolveKpiOverride = (widgetId) =>
  KPI_OVERRIDES.find((k) => widgetId?.startsWith(k.prefix)) || null;

const FUNNEL_TITLE_FOR_RECRUITERS = "Hiring Funnel for Recruiters";

const OrdersView = ({
  advancedFilters,
  advancedFilterOptions,
  onOrderClick,
  localFilters,
  selectedDate,
  clientDateRange,
  handleFilterChange,
  selectedPersonaType,
  selectedPersona,
  suggestions = {},
  managers = [],
  recruiters = [],
}) => {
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

  const {
    data: {
      data: { main: widgetList = [], managerDashboard = [], recruiterDashboard = [] } = {},
    } = {},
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

  // Inject persona-specific identifier into the filter payload so backend
  // scopes data per persona (Manager: managerId, Recruiter: recruiterId).
  const combinedFilters = useMemo(() => {
    if (!localFilters || !selectedDate) return null;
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

    const personaFilters = {};
    if (selectedPersonaType === "manager" && selectedPersona?.id) {
      personaFilters.managerId = selectedPersona.id;
    }
    if (selectedPersonaType === "recruiter" && selectedPersona?.id) {
      personaFilters.recruiterId = selectedPersona.id;
    }

    return {
      ...globalFilters,
      upToDateParam,
      useOldNewTable,
      weekStartDay: String(weekStart),
      ...localFilters,
      ...combined,
      ...personaFilters,
    };
  }, [
    globalFilters,
    localFilters,
    weekStart,
    advancedFilters,
    selectedDate,
    JSON.stringify(clientDateRange),
    selectedPersonaType,
    selectedPersona,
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

  // Manager-and-team card (Recruiter persona only) is its own widget id.
  const managerAndTeamWidgetId = useMemo(
    () =>
      recruiterDashboard?.find((w) =>
        w.widgetId?.startsWith("predictive_analytics_recruiter_manager_and_team")
      )?.widgetId || null,
    [recruiterDashboard]
  );

  const managerAndTeamQuery = useFetchWidgetData({
    queryKey: ["recruiter_manager_and_team", combinedFilters],
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    apiIdentifier: managerAndTeamWidgetId,
    payload: combinedFilters ? { filters: combinedFilters } : null,
    enabled: selectedPersonaType === "recruiter" && !!managerAndTeamWidgetId && !!combinedFilters,
  });
  const managerAndTeamData = managerAndTeamQuery?.data?.data?.data || [];
  const managerAndTeamLoading =
    !!(managerAndTeamQuery?.isPending || managerAndTeamQuery?.isFetching) &&
    selectedPersonaType === "recruiter";

  const loaders = useMemo(() => {
    if (!widgets?.length) return {};
    const allWidgets = widgets?.flatMap((row) => row);
    const widgetLoaders = allWidgets.reduce((acc, { widgetId }, index) => {
      if (widgetId?.startsWith("predictive_analytics_job_performance_table")) {
        return { ...acc, [widgetId]: false };
      }
      const isWidgetLoading = apiResponse[index]?.isPending || apiResponse[index]?.isIdle;
      return { ...acc, [widgetId]: !!isWidgetLoading };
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
        funnelTitleOverride={FUNNEL_TITLE_FOR_RECRUITERS}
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

  const isRecruiter = selectedPersonaType === "recruiter";

  const filterSections = useMemo(
    () => getFilterSections({ persona: selectedPersonaType, tab: "orders" }),
    [selectedPersonaType]
  );

  const { registerTarget, highlightedId } = useScrollHighlight({
    ready: !isLoading && !!widgets?.length,
  });

  // Render a single Row 0 widget. KPI tiles use the new KpiTrendCard;
  // everything else falls back to the dispatched widget.Component.
  const renderRow0Widget = (widget) => {
    const kpi = resolveKpiOverride(widget.widgetId);
    if (!kpi) {
      return (
        <WidgetSkeleton style={{ flex: widget.widgetPosition.width }} key={widget.widgetId}>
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
      );
    }
    return (
      <div style={{ flex: 1, minWidth: 0 }} key={widget.widgetId}>
        <KpiTrendCard
          data={widgetDataMap[widget.widgetId]}
          isLoading={!!loaders[widget.widgetId]}
          title={kpi.title}
          icon={kpi.icon}
          iconColor={kpi.iconColor}
          valueKey={kpi.valueKey}
          dateKey={kpi.dateKey}
          prevCurrentKey={kpi.prevCurrentKey}
          overallKey={kpi.overallKey}
          aggregation={kpi.aggregation}
          diffType={kpi.diffType}
          format={kpi.format}
        />
      </div>
    );
  };

  return (
    <AnalyticsContainer>
      <ContentContainer>
        {filterSections?.length ? (
          <div style={{ display: "flex", alignItems: "center" }}>
            <AddFiltersButton
              sections={filterSections}
              value={localFilters || {}}
              suggestions={suggestions}
              managers={managers}
              recruiters={recruiters}
              onFilterChange={handleFilterChange}
            />
          </div>
        ) : null}
        {!isLoading && !!widgets?.length && (
          <>
            {/* Row 0 — KPI tiles + (recruiter only) ManagerAndTeamCard prepended */}
            {!!widgets[0]?.length && (
              <Row index={0} $compact>
                {isRecruiter && (
                  <div style={{ flex: 1, minWidth: 0 }} key="manager-and-team">
                    <ManagerAndTeamCard
                      data={managerAndTeamData}
                      isLoading={managerAndTeamLoading}
                    />
                  </div>
                )}
                {widgets[0].map((widget) =>
                  loaders[widget.widgetId] && !resolveKpiOverride(widget.widgetId) ? (
                    <WidgetLoader
                      style={{ flex: widget.widgetPosition.width }}
                      key={widget.widgetId}
                    />
                  ) : (
                    renderRow0Widget(widget)
                  )
                )}
              </Row>
            )}

            {/* Rows 1-2 (legacy positions 1 and 2 — typically Breakdown By / Performance Analysis) */}
            {[...widgets.slice(1, 3)].map((row, index) => {
              const isBreakdownBy = row.some((w) =>
                w.widgetId?.startsWith("predictive_analytics_breakdown_by")
              );
              const rowContent = (
                <Row key={row[0]?.widgetId} index={index + 1}>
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
                          hideSearch={widget.widgetId?.startsWith(
                            "predictive_analytics_breakdown_by"
                          )}
                        />
                      </WidgetSkeleton>
                    )
                  )}
                </Row>
              );
              if (isBreakdownBy) {
                return (
                  <HighlightTarget
                    key={`hl-${row[0]?.widgetId}`}
                    ref={registerTarget(SCROLL_TARGETS.BREAKDOWN_BY)}
                    data-highlighted={
                      highlightedId === SCROLL_TARGETS.BREAKDOWN_BY ? "true" : undefined
                    }
                  >
                    {rowContent}
                  </HighlightTarget>
                );
              }
              return rowContent;
            })}

            {/* Row 3 — combined Source Performance + Hiring Funnel */}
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

            {/* Rows 4+ — Orders Breakdown table and anything below */}
            {[...widgets.slice(4)]?.map((row, index) => {
              const isOrdersBreakdownTable = row.some((w) =>
                w.widgetId?.startsWith("predictive_analytics_job_performance_table")
              );
              const rowContent = (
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
              );
              if (isOrdersBreakdownTable) {
                return (
                  <HighlightTarget
                    key={`hl-${row[0]?.widgetId}`}
                    ref={registerTarget(SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE)}
                    data-highlighted={
                      highlightedId === SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE
                        ? "true"
                        : undefined
                    }
                  >
                    {rowContent}
                  </HighlightTarget>
                );
              }
              return rowContent;
            })}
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

export default OrdersView;
