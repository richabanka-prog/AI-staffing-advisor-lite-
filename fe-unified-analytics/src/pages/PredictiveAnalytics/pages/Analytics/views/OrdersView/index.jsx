import { isAfter, isSameDay, startOfMonth, subMonths } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  Briefcase,
  TriangleAlert,
  Calendar,
  Target,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  AnalyticsContainer,
  ContentContainer,
  EmptyContainer,
  HighlightTarget,
  Row,
  ScrollableKpiRow,
  KpiScrollWrapper,
  KpiScrollButton,
} from "../../styles";
import { SCROLL_TARGETS } from "../../scrollTargets";
import { useScrollHighlight } from "../../../../../../utils/useScrollHighlight";

import Loader from "../../../../../../components/common/Loader";
import WidgetLoader from "../../../../../../components/common/WidgetLoader";
import WidgetSkeleton from "../../../../../../components/common/WidgetSkeleton";
import Datepicker from "../../../../../../components/common/Datepicker";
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
import LocalFilterChips from "../../components/AddFiltersButton/LocalFilterChips";
import { getFilterSections } from "../../components/AddFiltersButton/configs";
import { translateIdFilters, buildRecruiterOptionsFromCatalog } from "../RecruitersView/helpers";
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
    title: "Total risky orders",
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
    title: "Average time to fill",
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
    // Average time to fill is shown as a whole number of days (rounded) with a "days" unit.
    format: "number",
    unit: "days",
  },
  {
    prefix: "predictive_analytics_fill_probability",
    title: "Average fill probability",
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

// Evergreen KPI definitions for the 2 synthetic Hiring/Sourcing tiles. They reuse
// KpiTrendCard with the same overall* keys as the canonical "Total active orders" tile.
const HIRING_KPI = {
  title: "Total hiring orders",
  icon: <Briefcase size={18} />,
  iconColor: "#388E3C",
  valueKey: ["Total Active Jobs", "total_active_jobs"],
  dateKey: ["Event Date", "event Date"],
  prevCurrentKey: ["Prev Current", "prev_current"],
  overallKey: "overall_total_active_jobs",
  aggregation: "latest",
};
const SOURCING_KPI = {
  title: "Total sourcing orders",
  icon: <Briefcase size={18} />,
  iconColor: "#3D5AFE",
  valueKey: ["Total Active Jobs", "total_active_jobs"],
  dateKey: ["Event Date", "event Date"],
  prevCurrentKey: ["Prev Current", "prev_current"],
  overallKey: "overall_total_active_jobs",
  aggregation: "latest",
};

const Row0Scrollable = ({
  isRecruiter,
  managerAndTeamData,
  managerAndTeamLoading,
  widgets,
  loaders,
  renderRow0Widget,
  hiringData,
  hiringLoading,
  sourcingData,
  sourcingLoading,
  hidingAll,
  hidingHiring,
  hidingSourcing,
}) => {
  const scrollRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return undefined;
    const handler = () => updateScrollState();
    el.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      el.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);

  // Re-evaluate when content changes (data load can change scrollWidth).
  useEffect(() => {
    updateScrollState();
  }, [widgets, hiringData, sourcingData, hidingAll]);

  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(240, el.clientWidth * 0.6);
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  return (
    <KpiScrollWrapper>
      <KpiScrollButton
        type="button"
        $side="left"
        $visible={canPrev}
        onClick={() => scrollBy("prev")}
        aria-label="Scroll left"
      >
        <ChevronLeft size={16} />
      </KpiScrollButton>
      <KpiScrollButton
        type="button"
        $side="right"
        $visible={canNext}
        onClick={() => scrollBy("next")}
        aria-label="Scroll right"
      >
        <ChevronRight size={16} />
      </KpiScrollButton>
      <ScrollableKpiRow ref={scrollRef}>
        {isRecruiter && (
          <div key="manager-and-team" style={{ minWidth: 260 }}>
            <ManagerAndTeamCard data={managerAndTeamData} isLoading={managerAndTeamLoading} />
          </div>
        )}
        {widgets.map((widget) => {
          // When an orderPurpose filter is active, hide the canonical "Total active orders" tile.
          if (hidingAll && widget.widgetId?.startsWith("predictive_analytics_total_active_jobs")) {
            return null;
          }
          return loaders[widget.widgetId] && !resolveKpiOverride(widget.widgetId) ? (
            <WidgetLoader style={{ minWidth: 240 }} key={widget.widgetId} />
          ) : (
            renderRow0Widget(widget)
          );
        })}
        {!hidingHiring && (
          <div key="kpi-hiring" style={{ minWidth: 240 }}>
            <KpiTrendCard
              data={hiringData}
              isLoading={hiringLoading}
              title={HIRING_KPI.title}
              icon={HIRING_KPI.icon}
              iconColor={HIRING_KPI.iconColor}
              valueKey={HIRING_KPI.valueKey}
              dateKey={HIRING_KPI.dateKey}
              prevCurrentKey={HIRING_KPI.prevCurrentKey}
              overallKey={HIRING_KPI.overallKey}
              aggregation={HIRING_KPI.aggregation}
            />
          </div>
        )}
        {!hidingSourcing && (
          <div key="kpi-sourcing" style={{ minWidth: 240 }}>
            <KpiTrendCard
              data={sourcingData}
              isLoading={sourcingLoading}
              title={SOURCING_KPI.title}
              icon={SOURCING_KPI.icon}
              iconColor={SOURCING_KPI.iconColor}
              valueKey={SOURCING_KPI.valueKey}
              dateKey={SOURCING_KPI.dateKey}
              prevCurrentKey={SOURCING_KPI.prevCurrentKey}
              overallKey={SOURCING_KPI.overallKey}
              aggregation={SOURCING_KPI.aggregation}
            />
          </div>
        )}
      </ScrollableKpiRow>
    </KpiScrollWrapper>
  );
};

const OrdersView = ({
  advancedFilters,
  advancedFilterOptions,
  onOrderClick,
  localFilters,
  selectedDate,
  clientDateRange,
  dateRange,
  onDateChange,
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

  // Parse a "<X> Values" key from the filter_value_catalog (data[0], JSON-stringified array).
  const parseCatalogValues = (key) => {
    const raw = filterCatalog?.data?.[0]?.[key];
    if (!raw) return [];
    try {
      const arr = typeof raw === "string" ? JSON.parse(raw) : raw;
      return Array.isArray(arr) ? arr.filter(Boolean) : [];
    } catch {
      return [];
    }
  };

  // Source the "+ Add filters" option lists from filter_value_catalog so every persona's
  // dropdowns are populated from the same catalog (keyed by the AddFiltersButton
  // "suggestions:<key>" convention). Merge over any incoming suggestions prop.
  const catalogSuggestions = useMemo(
    () => ({
      ...suggestions,
      client: parseCatalogValues("Client Values"),
      costCenter: parseCatalogValues("Cost Center Values"),
      region: parseCatalogValues("Region Values"),
      branch: parseCatalogValues("Branch Values"),
      state: parseCatalogValues("Job State Values"),
      city: parseCatalogValues("Job City Values"),
      zip: parseCatalogValues("Job Zip Values"),
      jobCategory: parseCatalogValues("Job Category Values"),
      jobType: parseCatalogValues("Job Type Values"),
      sourceName: parseCatalogValues("Source Values"),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filterCatalog, suggestions]
  );

  // Recruiter dropdown options for the Manager Orders sub-tab "+ Add filters" Recruiter filter,
  // sourced from the catalog "Recruiter Values" (emails) mapped to the persona recruiter list.
  const catalogRecruiterOptions = useMemo(
    () => buildRecruiterOptionsFromCatalog(filterCatalog, recruiters),
    [filterCatalog, recruiters]
  );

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
      // Translate the local managerIdFilter/recruiterIdFilter into the BE keys managerId/recruiterId
      // before they reach the BreakdownTable (which reads combinedFilters). Orders has no scatter,
      // so this always translates; riskGroupLabel / breakdownBy* / dimension chips pass through.
      ...translateIdFilters(localFilters),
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

  // === Evergreen: Total Hiring / Total Sourcing KPI tiles ============================
  // Both tiles call the same `predictive_analytics_total_active_jobs` widget with
  // an additional orderPurpose filter. Distinct queryKeys prevent React Query dedup.
  const totalActiveJobsWidgetId = useMemo(
    () =>
      widgetList?.find((w) => w?.widgetId?.startsWith("predictive_analytics_total_active_jobs"))
        ?.widgetId || null,
    [widgetList]
  );

  // Hide the Hiring/Sourcing tile that matches the active global+local orderPurpose
  // filter — per spec, choosing a purpose narrows the KPI row down to the matching one.
  const activeOrderPurpose =
    combinedFilters?.orderPurpose || combinedFilters?.ordersOrderPurpose || null;
  const hidingHiring = activeOrderPurpose === "sourcing";
  const hidingSourcing = activeOrderPurpose === "hiring";
  const hidingAll = !!activeOrderPurpose; // also hide the original "Total active orders" tile

  const hiringPayload = useMemo(() => {
    if (!combinedFilters) return null;
    return { filters: { ...combinedFilters, orderPurpose: "hiring" } };
  }, [combinedFilters]);
  const sourcingPayload = useMemo(() => {
    if (!combinedFilters) return null;
    return { filters: { ...combinedFilters, orderPurpose: "sourcing" } };
  }, [combinedFilters]);

  const hiringQuery = useFetchWidgetData({
    queryKey: ["total_active_jobs__hiring", hiringPayload?.filters],
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    apiIdentifier: totalActiveJobsWidgetId,
    payload: hiringPayload,
    enabled: !!totalActiveJobsWidgetId && !!hiringPayload && !hidingHiring,
  });
  const sourcingQuery = useFetchWidgetData({
    queryKey: ["total_active_jobs__sourcing", sourcingPayload?.filters],
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey,
    apiIdentifier: totalActiveJobsWidgetId,
    payload: sourcingPayload,
    enabled: !!totalActiveJobsWidgetId && !!sourcingPayload && !hidingSourcing,
  });
  const hiringData = hiringQuery?.data?.data?.data || [];
  const sourcingData = sourcingQuery?.data?.data?.data || [];
  const hiringLoading = !!(hiringQuery?.isPending || hiringQuery?.isFetching);
  const sourcingLoading = !!(sourcingQuery?.isPending || sourcingQuery?.isFetching);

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
      <div style={{ minWidth: 240 }} key={widget.widgetId}>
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
          unit={kpi.unit}
        />
      </div>
    );
  };

  return (
    <AnalyticsContainer>
      <ContentContainer>
        {/* Local-filter row: AddFilters + chips on the left, Date Range Selector on the right.
            The date selector lives here (Orders sub-tab only), not in the global filters row. */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            {filterSections?.length ? (
              <>
                <AddFiltersButton
                  sections={filterSections}
                  value={localFilters || {}}
                  suggestions={catalogSuggestions}
                  managers={managers}
                  recruiters={
                    catalogRecruiterOptions?.length ? catalogRecruiterOptions : recruiters
                  }
                  onFilterChange={handleFilterChange}
                />
                <LocalFilterChips
                  sections={filterSections}
                  value={localFilters || {}}
                  suggestions={catalogSuggestions}
                  managers={managers}
                  recruiters={
                    catalogRecruiterOptions?.length ? catalogRecruiterOptions : recruiters
                  }
                  onFilterChange={handleFilterChange}
                />
              </>
            ) : null}
          </div>
          <Datepicker
            selected={selectedDate}
            className="Predictive__Datepicker"
            showLatestOption={true}
            minDate={parseDateToCurrentTimezone(dateRange?.[0])}
            maxDate={parseDateToCurrentTimezone(dateRange?.[1])}
            onChange={onDateChange}
          />
        </div>
        {!isLoading && !!widgets?.length && (
          <>
            {/* Row 0 — horizontally scrollable: ManagerAndTeamCard (Recruiter only) +
                BE-provided KPI tiles + Evergreen Total Hiring / Total Sourcing. */}
            {!!widgets[0]?.length && (
              <Row0Scrollable
                isRecruiter={isRecruiter}
                managerAndTeamData={managerAndTeamData}
                managerAndTeamLoading={managerAndTeamLoading}
                widgets={widgets[0]}
                loaders={loaders}
                renderRow0Widget={renderRow0Widget}
                hiringData={hiringData}
                hiringLoading={hiringLoading}
                sourcingData={sourcingData}
                sourcingLoading={sourcingLoading}
                hidingAll={hidingAll}
                hidingHiring={hidingHiring}
                hidingSourcing={hidingSourcing}
              />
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
                      highlightedId === SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE ? "true" : undefined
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
