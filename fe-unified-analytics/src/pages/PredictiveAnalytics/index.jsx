import { useState, useEffect, useMemo, useRef } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  useSearchParams,
  Navigate,
  Route,
  Routes,
  createSearchParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { startOfDay, endOfDay } from "date-fns";

import { PredictiveAnalyticsContainer, Body, SettingsButton, ModelAccuracyBadge } from "./styles";

import Analytics from "./pages/Analytics";
import InsightsRecommendations from "./pages/InsightsRecommendations";
import DetailedInsights from "./pages/DetailedInsights";
import InsightDetailsWrapper from "./pages/InsightDetailsWrapper";
import ProgrammaticIntelligence from "./pages/ProgrammaticIntelligence";
import DemandForecasting from "./pages/DemandForecasting";
import ScenarioPlanner from "./pages/ScenarioPlanner";
import ModelTrust from "./pages/ModelTrust";
import Settings from "./pages/Settings";
import UnlockPro from "./pages/UnlockPro";
import Subheader from "../../components/common/Subheader";
import Overview from "./pages/Overview";
import Nav from "../Reports/Nav";
import PersonaSelectionDropdown from "./pages/Overview/components/PersonaSelectionDropdown";
import PALoadingSkeleton from "./components/PALoadingSkeleton";
import { stripLocalFilterParams } from "./pages/Overview/redirectHelpers";
import Tab from "../../components/common/Tab";
import {
  PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE,
  PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_PROGRAMMATIC_INTELLIGENCE_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_DEMAND_FORECASTING_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_SCENARIO_PLANNER_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_UNLOCK_PRO_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { TABS, DEMO_TABS } from "./helpers";
import { useGlobalFiltersStore, useGlobalDataStore } from "../../stores/global";
import {
  GLOBAL_FILTER_KEYS,
  LOCAL_STORAGE_KEYS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
} from "../../constants/AppConstants";
import {
  useFetchPredictiveAnalyticsDateRange,
  useFetchPredictiveAnalyticsSuggestions,
} from "../../api/predictiveAnalytics";
import {
  buildDateRangePayload,
  buildSuggestionsPayload,
  getAdvancedFilterOptions,
} from "./pages/Analytics/helpers";
import { formatDate, parseDateToCurrentTimezone } from "../../utils/dateHelpers";
import {
  WIDGETS_CONFIG_MAP,
  buildDateRangeWidgetPayload,
  buildPayload,
  getDateRangeWidget,
} from "./pages/Overview/helpers";
import { getItemFromLocalStorage } from "../../helpers/localStorageHelpers";
import {
  useFetchWidgetData,
  useFetchWidgetsData,
  useFetchWidgetsForDashboard,
} from "../../api/common";

import Mixpanel from "../../services/MixPanel";
import { Settings as SettingsIcon } from "lucide-react";
import { CssBaseline, ThemeProvider, Typography } from "@mui/material";
import { appTheme } from "../../styles/theme";
import { getDashboardIdForProduct } from "../../utils/helpers";
import { PERMISSIONS } from "../../constants/Permissions";
import Upgrade from "../Upgrade";
import Locked from "../../components/common/Locked";
import { searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import AiStaffingUpsellBanner from "./Images/AI_STAFFFING_UPSELL.svg";
import Crousel1 from "./Images/Crousel1.svg";
import Crousel2 from "./Images/Crousel2.svg";
import Crousel3 from "./Images/Crousel3.svg";
import Crousel4 from "./Images/Crousel4.svg";
import Crousel5 from "./Images/Crousel5.svg";
import Crousel6 from "./Images/Crousel6.svg";

const PA_WIDGET_IMAGES = [Crousel1, Crousel2, Crousel3, Crousel4, Crousel5, Crousel6];

const DEMO_CLIENT_ID = "8ee2d026-5a01-4b28-b9c4-bdcedf306918";

const PredictiveAnalytics = () => {
  let [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { username, dashboards, permissions, predictiveAnalyticsPermissions, hierarchy } =
    useGlobalDataStore(
      useShallow((state) => ({
        username: state.username,
        dashboards: state.dashboards,
        permissions: state.permissions,
        predictiveAnalyticsPermissions: state.canUpdatePredictiveAnalyticsSettings,
        hierarchy: state.hierarchy,
      }))
    );

  const { globalFilters, isPALiteMode, setIsPALiteMode } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      isPALiteMode: state.isPALiteMode,
      setIsPALiteMode: state.setIsPALiteMode,
    }))
  );

  const [activeTab, setActiveTab] = useState(null);
  const [insightSelected, setInsightSelected] = useState(null);
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);
  const [insightData, setInsightData] = useState(null);
  const [localFilters, setLocalFilters] = useState(null);
  const [selectedView, toggleSelectedView] = useState(null);
  const [analyticsAdvancedFilters, setAnalyticsAdvancedFilters] = useState([]);
  const [insightsAdvancedFilters, setInsightsAdvancedFilters] = useState([]);
  const [selectedPersonaType, setSelectedPersonaType] = useState("ta_lead");
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [showPersonaSelectionDropdown, setShowPersonaSelectionDropdown] = useState(true);
  const [PersonalLabel, setPersonaLabel] = useState("Leadership View");
  const [showModelTrustPopup, setShowModelTrustPopup] = useState(false);
  const hasInitializedPersonaRef = useRef(false);

  const clientId = globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];

  useEffect(() => {
    if (!clientId) return;
    const saved = localStorage.getItem(`pa_mode_${clientId}`);
    setIsPALiteMode(saved === "lite");
  }, [clientId, setIsPALiteMode]);

  const handleModeToggle = (mode) => {
    setIsPALiteMode(mode === "lite");
    if (clientId) {
      localStorage.setItem(`pa_mode_${clientId}`, mode);
    }
  };

  const {
    data: { data: { managerDashboard = [], recruiterDashboard = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

  const { data: { data: suggestions = {} } = {}, isPending: isSuggestionsLoading } =
    useFetchPredictiveAnalyticsSuggestions(buildSuggestionsPayload({ filters: globalFilters }));

  const dateRangeWidget = useMemo(() => {
    return getDateRangeWidget(dashboards);
  }, [dashboards]);
  console.log({ dateRangeWidget }, "dateRangeWidget");

  const dateRangeWidgetPayload = useMemo(() => {
    return buildDateRangeWidgetPayload({
      filters: globalFilters,
      widget: dateRangeWidget,
      enabled: !!dateRangeWidget,
    });
  }, [globalFilters, dateRangeWidget]);

  // const { data: dateRangeResponse, isLoading: isDateRangeLoading } =
  //   useFetchWidgetData(dateRangeWidgetPayload);

  const {
    data: { data: { data: clientDateRange = [] } = {} } = {},
    isPending: isDateRangeLoading,
  } = useFetchPredictiveAnalyticsDateRange(buildDateRangePayload({ filters: globalFilters }));

  // Find manager/recruiter data widgets from apiDashboards
  const dataWidgets = useMemo(() => {
    // const managerDashboard =
    //   managerDashboard || [];
    // const recruiterDashboard =
    //   recruiterDashboard || [];
    const allWidgets = [...managerDashboard, ...recruiterDashboard];

    const managerDataWidget = allWidgets.find((w) =>
      w.widgetId?.startsWith("predictive_analytics_recruiter_manager_data")
    );
    const recruiterDataWidget = allWidgets.find((w) =>
      w.widgetId?.startsWith("predictive_analytics_recruiter_data")
    );

    const widgets = [];

    if (managerDataWidget) {
      // Get identifier without _pre_prod suffix
      const identifier = managerDataWidget.widgetId?.replace(/_pre_prod$/, "");
      const config =
        WIDGETS_CONFIG_MAP[identifier] ||
        WIDGETS_CONFIG_MAP["predictive_analytics_recruiter_manager_data"];
      if (config) {
        widgets.push({
          ...managerDataWidget,
          ...config,
          widgetId: managerDataWidget.widgetId,
          dataType: "manager",
        });
      }
    }

    if (recruiterDataWidget) {
      // Get identifier without _pre_prod suffix
      const identifier = recruiterDataWidget.widgetId?.replace(/_pre_prod$/, "");
      const config =
        WIDGETS_CONFIG_MAP[identifier] || WIDGETS_CONFIG_MAP["predictive_analytics_recruiter_data"];
      if (config) {
        widgets.push({
          ...recruiterDataWidget,
          ...config,
          widgetId: recruiterDataWidget.widgetId,
          dataType: "recruiter",
        });
      }
    }

    return widgets;
  }, [managerDashboard, recruiterDashboard]);

  // Fetch manager/recruiter data from API
  const dataWidgetResponses = useFetchWidgetsData(
    buildPayload({
      filters: globalFilters,
      widgets: dataWidgets,
      enabled: dataWidgets.length > 0,
    })
  );

  // Transform API responses to dropdown format - Managers
  const managers = useMemo(() => {
    const managerWidgetIndex = dataWidgets.findIndex((w) => w.dataType === "manager");
    if (managerWidgetIndex === -1) return [];

    const response = dataWidgetResponses[managerWidgetIndex];
    if (response?.isPending || !response?.data) return [];

    const data = response?.data?.data?.data || [];

    return data.map((item) => ({
      manager_id: item["Manager ID"],
      manager_name: item["Manager Name"],
      email: item["Manager Email"],
      clientId: item["Client ID"],
    }));
  }, [dataWidgetResponses, dataWidgets]);

  // Transform API responses to dropdown format - Recruiters
  const recruiters = useMemo(() => {
    const recruiterWidgetIndex = dataWidgets.findIndex((w) => w.dataType === "recruiter");
    if (recruiterWidgetIndex === -1) return [];

    const response = dataWidgetResponses[recruiterWidgetIndex];
    if (response?.isPending || !response?.data) return [];

    const data = response?.data?.data?.data || [];

    return data.map((item) => ({
      id: item["Recruiter ID"],
      name: item["Recruiter Name"],
      email: item["Recruiter Email"],
      clientId: item["Client ID"],
    }));
  }, [dataWidgetResponses, dataWidgets]);

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions({
      suggestions,
      allSuggestions: suggestions,
      advancedFilters: analyticsAdvancedFilters,
    });
  }, [JSON.stringify(suggestions), JSON.stringify(analyticsAdvancedFilters)]);

  useEffect(() => {
    const currentRoute = window.location.pathname.split("/").pop();
    const tab =
      TABS.find((t) => t.route === currentRoute) || DEMO_TABS.find((t) => t.route === currentRoute);
    if (tab) {
      setActiveTab(tab);
    }
  }, [window.location.pathname]);

  // The in-place Detailed Insights view (opened from an Insights card) is parent local state, not a
  // route. Without this, navigating to another tab leaves it mounted over the new tab. Close it
  // whenever we leave the Insights & Recommendations route. Covers sidebar tabs, Settings, browser
  // back, and programmatic nav — every way the route can change.
  useEffect(() => {
    const currentRoute = location.pathname.split("/").pop();
    if (currentRoute !== PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER) {
      if (isDetailedInsightsOpen) toggleDetailedInsights(false);
      if (insightSelected) setInsightSelected(null);
    }
  }, [location.pathname, isDetailedInsightsOpen, insightSelected]);

  const isSettings = useMemo(() => {
    return (
      window.location.pathname.split("/").pop() === PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER
    );
  }, [window.location.pathname]);

  const hasPredictiveAnalyticsEnabled = useMemo(() => {
    const paHierarchy = hierarchy?.["PREDICTIVE_ANALYTICS"];
    if (!paHierarchy?.length) return false;

    const clientId = globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
    if (!clientId) return false;

    return paHierarchy.some((account) =>
      account.subAccounts?.some((subAccount) =>
        subAccount.clients?.some((client) => client.id === clientId)
      )
    );
  }, [hierarchy, globalFilters]);

  // `hierarchy` is bootstrapped separately (and later) than the 4 core session calls that gate
  // <Outlet/> in pages/index.jsx, so this page can mount while it's still null. While loading,
  // `hasPredictiveAnalyticsEnabled` is false AND the <Upgrade> branch (needs hierarchy !== null)
  // is unreachable — without this flag the whole content area would render blank. Use == to also
  // catch undefined.
  const isHierarchyLoading = hierarchy == null;

  // Account/sub-account chosen but NO client selected: PA is client-scoped, so show a "pick a
  // client" prompt (mirrors SocialAnalytics) instead of the upgrade upsell. Only when an account
  // context exists — otherwise fall through to the normal upgrade/enabled branches.
  const noClientSelected =
    !globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] &&
    !!(
      globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
      globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]
    );

  const isDemoClient = useMemo(
    () => globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] === DEMO_CLIENT_ID,
    [globalFilters]
  );

  const handlePersonaSelect = (personaType, persona) => {
    setSelectedPersonaType(personaType);
    setSelectedPersona(persona);
    setPersonaLabel(PERSONA_LABEL_MAP[personaType] || "Leadership View");

    // Changing the persona (TA Lead <-> Manager <-> Recruiter, or Manager 1 -> Manager 2,
    // Recruiter 1 -> Recruiter 2) invalidates every previously selected filter — a recruiter
    // chosen under Manager 1 doesn't exist under Manager 2, an advanced-filter value picked for
    // one persona has no meaning for another, etc. Reset the filter state THIS component owns
    // (the advanced-filter chip bar + the Insights chips/selectedView).
    //
    // The PER-VIEW localFilters (the Orders "+ Add filters" client/riskGroupLabel, the Overview
    // Hiring-Funnel recruiter selector, etc.) live inside the persona views, NOT here. Those are
    // cleared by REMOUNTING the whole subtree: <Overview> and <Analytics> carry a
    // `key={`${selectedPersonaType}|${selectedPersona?.id}`}`, so a persona change recreates them
    // with default localFilters. (Resetting them from here is impossible — the parent doesn't own
    // that state — which is why an earlier per-component reset attempt failed.)
    //
    // NOTE: do NOT call setSearchParams here. It triggers a router navigation that re-renders the
    // PersonaSelectionDropdown mid-click and stops its own setIsOpen(false) from closing the menu
    // after a selection. Stripping stale analytics*Local* params is unnecessary anyway — every
    // Analytics sub-tab seeds those params only once on mount (seedAppliedRef), so a mid-session
    // persona change never re-reads them; the next plain tab nav strips them (§11.7).
    setLocalFilters(null);
    setAnalyticsAdvancedFilters([]);
    setInsightsAdvancedFilters([]);
    toggleSelectedView(null);
  };

  useEffect(() => {
    if (!!clientDateRange?.length) {
      const maxDate = parseDateToCurrentTimezone(clientDateRange?.[0]?.["Max Date"]);
      const dateString = `${formatDate(
        startOfDay(maxDate),
        "start"
      )} to ${formatDate(endOfDay(maxDate), "end")}`;
      setTimeout(() => {
        setSearchParams((sp) => ({
          ...Object.fromEntries([...sp]),
          [GLOBAL_FILTER_KEYS.DATE]: dateString,
          [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: dateString,
        }));
      }, 10);
    }
  }, [JSON.stringify(clientDateRange)]);

  const USER_PERSONA_PERMISSION_MAP = {
    predictive_analytics_ta_lead_access: "ta_lead",
    predictive_analytics_manager_access: "manager",
    predictive_analytics_recruiter_access: "recruiter",
  };
  const PERSONA_LABEL_MAP = {
    ta_lead: "Leadership View",
    manager: "Manager View",
    recruiter: "Recruiter View",
  };

  useEffect(() => {
    // Only run initialization once
    if (hasInitializedPersonaRef.current) return;

    if (predictiveAnalyticsPermissions?.length > 0 && predictiveAnalyticsPermissions?.length < 3) {
      const permissions = predictiveAnalyticsPermissions;
      const userEmail = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL);

      let personaType = null;
      permissions.forEach((permission) => {
        if (USER_PERSONA_PERMISSION_MAP[permission]) {
          personaType = USER_PERSONA_PERMISSION_MAP[permission];
        }
      });
      // Find the user's ID from recruiters or managers list based on persona type and email
      let personaId = "";
      if (personaType === "recruiter" && recruiters?.length === 0) return;
      if (personaType === "manager" && managers?.length === 0) return;
      if (personaType === "recruiter") {
        const matchingRecruiter = recruiters.find(
          (r) => r.email?.toLowerCase() === userEmail?.toLowerCase()
        );
        personaId = matchingRecruiter?.id || "";
      } else if (personaType === "manager") {
        const matchingManager = managers?.find(
          (m) => m.email?.toLowerCase() === userEmail?.toLowerCase()
        );
        personaId = matchingManager?.manager_id || "";
      }
      // Only mark as initialized when we have the ID (lists are loaded)
      if (personaId) {
        hasInitializedPersonaRef.current = true;
      }
      if (personaType === "ta_lead") {
        setSelectedPersona(null);
      } else {
        setSelectedPersona({
          id: personaId,
          email: userEmail,
          name: username,
        });
      }
      setSelectedPersonaType(personaType);
      setPersonaLabel(PERSONA_LABEL_MAP[personaType]);
      setShowPersonaSelectionDropdown(false);
    } else if (predictiveAnalyticsPermissions?.length >= 3) {
      // For 3 permissions, mark as initialized immediately
      hasInitializedPersonaRef.current = true;
      setSelectedPersona(null);
      setSelectedPersonaType("ta_lead");
      setPersonaLabel("Leadership View");
      setShowPersonaSelectionDropdown(true);
    }
  }, [predictiveAnalyticsPermissions, recruiters, managers]);

  // When the user switches Account / Sub-account / Client from the global header,
  // the previously selected Manager/Recruiter persona no longer belongs to the new
  // client. Reset to the default Leadership (ta_lead) view and land on Overview so
  // we never carry a stale persona selection into a client that doesn't have it.
  const lastAccountClientKeyRef = useRef(null);
  useEffect(() => {
    const key = [
      globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
    ].join("|");

    // Skip until a client is actually selected.
    if (!globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return;

    // First time we see a client — record it, don't reset (preserves initial persona
    // init + deep-linked routes on first load).
    if (lastAccountClientKeyRef.current === null) {
      lastAccountClientKeyRef.current = key;
      return;
    }

    if (lastAccountClientKeyRef.current === key) return;
    lastAccountClientKeyRef.current = key;

    // Reset persona to default Leadership view.
    setSelectedPersona(null);
    setSelectedPersonaType("ta_lead");
    setPersonaLabel("Leadership View");
    // Allow persona re-initialization for the new client's persona lists.
    hasInitializedPersonaRef.current = false;

    // Clear the top Analytics advanced-filter bar chips (Client / Cost center / Region) and the
    // Insights advanced filters — they belong to the previous client and must not carry over
    // (mirrors handlePersonaSelect's reset). The local "+ Add filters" chips live in the
    // remounted <Analytics>/<Overview> subtree (persona key-remount) + are URL-stripped below.
    setAnalyticsAdvancedFilters([]);
    setInsightsAdvancedFilters([]);

    // Move to Overview by default, preserving the (now-updated) global filter params but
    // stripping any stale analytics local-filter params so they don't survive the reset.
    const search = stripLocalFilterParams(searchParams).toString();
    navigate({
      pathname: PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE,
      search: search ? `?${search}` : "",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
    globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
    globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
  ]);
  console.log("clientDateRange", permissions);
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <PredictiveAnalyticsContainer>
        {!isDetailedInsightsOpen && !isSettings && (
          <>
            {(hasPredictiveAnalyticsEnabled || isHierarchyLoading) && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: "100%",
                }}
              >
                <Subheader
                  title={PREDICTIVE_ANALYTICS_IDENTIFIERS.label}
                  showSaveSchedule={false}
                  showDatepicker={false}
                />
                <Tab
                  options={[
                    { title: "Full", value: "full" },
                    { title: "Lite", value: "lite" },
                  ]}
                  selected={isPALiteMode ? "lite" : "full"}
                  onTabChange={(tab) => handleModeToggle(tab.value)}
                />
                <div style={{ marginLeft: "auto" }} />
                {activeTab?.route === PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER &&
                  clientDateRange?.[0]?.["Max Date"] && (
                    <div
                      style={{
                        fontSize: "14px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <span style={{ fontWeight: 400 }}>Up to latest data: </span>
                      <span style={{ fontWeight: 500 }}>
                        {new Date(clientDateRange[0]["Max Date"]).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  )}
                {isDemoClient && (
                  <ModelAccuracyBadge onClick={() => setShowModelTrustPopup(true)}>
                    🎯 Trust Score: 84.1%
                  </ModelAccuracyBadge>
                )}
                {!!permissions.includes(PERMISSIONS.PREDICTIVE_ANALYTICS_SETTINGS) && (
                  <SettingsButton
                    onClick={() => {
                      const params = stripLocalFilterParams(searchParams);
                      params.delete("focus_area");
                      params.delete("tag");
                      const search = params.toString();
                      navigate({
                        pathname: PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER,
                        search: search ? `?${search}` : "",
                      });
                    }}
                  >
                    <SettingsIcon size={16} color="#303F9F" />
                    <Typography variant="body1Medium" color="#303F9F">
                      Go to settings
                    </Typography>
                  </SettingsButton>
                )}
                {!isPALiteMode && showPersonaSelectionDropdown && (
                  <PersonaSelectionDropdown
                    recruiters={recruiters}
                    managers={managers}
                    onSelect={handlePersonaSelect}
                    selectedPersonaType={selectedPersonaType}
                    selectedPersona={selectedPersona}
                  />
                )}
              </div>
            )}
            <Body>
              {isHierarchyLoading && <PALoadingSkeleton variant={selectedPersonaType} />}
              {!isHierarchyLoading && hasPredictiveAnalyticsEnabled && (
                <Routes>
                  <Route
                    path={PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER}
                    element={
                      <Overview
                        // Remount the whole persona-scoped subtree on ANY persona change (type OR
                        // identity, e.g. Manager 1 -> Manager 2). A fresh mount gives the child views
                        // default localFilters, so a filter applied under the old persona can't ride
                        // into the new persona's payload (the stale value used to survive in the per-
                        // view localFilters and keep affecting the displayed data even after the chip
                        // disappeared). See PREDICTIVE_ANALYTICS_V3_CONTEXT.md §10.2 / §5 #11.
                        key={`${selectedPersonaType}|${selectedPersona?.id ?? ""}`}
                        selectedPersonaType={selectedPersonaType}
                        selectedPersona={selectedPersona}
                        recruiters={recruiters}
                        onDetailedInsights={(insight) => {
                          if (insight) {
                            setInsightData(insight);
                          }
                          // Strip stale analytics local-filter params, then set the insights-tab
                          // params this CTA owns (focus_area / tag / open_insight_id).
                          const params = stripLocalFilterParams(searchParams);
                          if (insight?.["Insight Group"] === "focus_area") {
                            params.set("focus_area", insight["Insight Group Value"]);
                          }
                          if (insight?.["Insight Group"] === "tag") {
                            params.set("tag", insight["Insight Group Value"]);
                          }
                          if (insight?.openDetailedView === true && insight?.insight_id) {
                            params.set("open_insight_id", insight.insight_id);
                          }
                          const search = params.toString();
                          const route = TABS.find(
                            (t) => t.title === "Insights and recommendations"
                          )?.route;
                          navigate({
                            pathname: route,
                            search: search ? `?${search}` : "",
                          });
                        }}
                        onFilterChange={(filters) => {
                          setLocalFilters(filters);
                          const keys = Object.keys(filters);
                          const values = Object.values(filters);
                          const advancedFilters = advancedFilterOptions
                            ?.filter((item) => keys.includes(item.field) && !!item?.options?.length)
                            ?.map((item) => {
                              const option = item.options?.find((option) =>
                                values.includes(option.id)
                              );
                              return {
                                key: item.name,
                                matcher: "is",
                                value: option?.name,
                                field: item.field,
                                label: option?.label || option?.name.toLocaleLowerCase(),
                              };
                            });
                          setAnalyticsAdvancedFilters(advancedFilters);
                          // Filter context travels via React state (analyticsAdvancedFilters), not
                          // these URL params — strip stale analytics local params so none ride along.
                          const search = stripLocalFilterParams(searchParams).toString();
                          const route = TABS.find((t) => t.title === "Analytics")?.route;
                          // Land directly on the Orders subtab so the filter context (clients,
                          // cost centers, etc. from TopHealth and similar widgets) shows the
                          // orders breakdown, not the recruiters list.
                          navigate({
                            pathname: `${route}/orders`,
                            search: search ? `?${search}` : "",
                          });
                        }}
                      />
                    }
                  />
                  <Route
                    path={`${PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER}/*`}
                    element={
                      <Analytics
                        // Remount on ANY persona change so the Analytics sub-tabs (Orders/Recruiters/
                        // WFP) start from default localFilters — a "+ Add filters" selection (e.g.
                        // client / riskGroupLabel) applied under the old persona must not keep
                        // shipping in the new persona's widget payloads. See §10.2 / §5 #11.
                        key={`${selectedPersonaType}|${selectedPersona?.id ?? ""}`}
                        // filters={localFilters}
                        advancedFilters={analyticsAdvancedFilters}
                        selectedPersonaType={selectedPersonaType}
                        selectedPersona={selectedPersona}
                        managers={managers}
                        recruiters={recruiters}
                        onAdvancedFiltersChange={(filters) => {
                          setAnalyticsAdvancedFilters(filters);
                          Mixpanel?.trackEvent?.("PA Filters Applied", {
                            "Filter Name": filters?.map((item) => item.key).join(", "),
                            "Filter Value": filters?.map((item) => item.value).join(", "),
                            "Screen Name": "PA Analytics",
                          });
                        }}
                        onOrderClick={(row) => {
                          const insightId = row?.insight_id || row?.insightId || row?.ID;
                          const params = Object.fromEntries([...searchParams]);
                          params.view = "recruiter";
                          params.source = "analytics";
                          const urlSearchParams = new URLSearchParams(params).toString();
                          if (insightId) {
                            navigate({
                              pathname: `${PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER}/${insightId}`,
                              search: `?${urlSearchParams}`,
                            });
                          } else {
                            navigate(
                              {
                                pathname: `${PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER}/no-insight`,
                                search: `?${urlSearchParams}`,
                              },
                              { state: { rowData: row } }
                            );
                          }
                        }}
                      />
                    }
                  />
                  <Route
                    path={PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER}
                    element={
                      <InsightsRecommendations
                        insight={insightData}
                        onDetailedInsights={(insight) => {
                          setInsightSelected(insight);
                          toggleDetailedInsights(true);
                        }}
                        selectedView={selectedView}
                        onSelectedViewChange={toggleSelectedView}
                        onAdvancedFiltersChange={(filters) => {
                          setInsightsAdvancedFilters(filters);
                          Mixpanel?.trackEvent?.("PA Filters Applied", {
                            "Filter Name": filters?.map((item) => item.key).join(", "),
                            "Filter Value": filters?.map((item) => item.value).join(", "),
                            "Screen Name": "PA Insights",
                          });
                        }}
                        advancedFilters={insightsAdvancedFilters}
                        selectedPersonaType={selectedPersonaType}
                        selectedPersona={selectedPersona}
                      />
                    }
                  />
                  <Route
                    path={`${PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER}/:insightId`}
                    element={
                      <InsightDetailsWrapper
                        personaType={selectedPersonaType}
                        selectedPersona={selectedPersona}
                      />
                    }
                  />
                  {isDemoClient && (
                    <Route
                      path={PREDICTIVE_ANALYTICS_PROGRAMMATIC_INTELLIGENCE_ROUTE_IDENTIFIER}
                      element={<ProgrammaticIntelligence />}
                    />
                  )}
                  {isDemoClient && (
                    <Route
                      path={PREDICTIVE_ANALYTICS_DEMAND_FORECASTING_ROUTE_IDENTIFIER}
                      element={<DemandForecasting />}
                    />
                  )}
                  {isDemoClient && (
                    <Route
                      path={PREDICTIVE_ANALYTICS_SCENARIO_PLANNER_ROUTE_IDENTIFIER}
                      element={<ScenarioPlanner />}
                    />
                  )}
                  {isPALiteMode && (
                    <Route
                      path={PREDICTIVE_ANALYTICS_UNLOCK_PRO_ROUTE_IDENTIFIER}
                      element={<UnlockPro />}
                    />
                  )}
                  <Route
                    path={PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER}
                    element={<Settings />}
                  />
                  <Route
                    path={""}
                    element={
                      <Nav
                        to={`${PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE}?${createSearchParams(
                          Object.fromEntries([...searchParams])
                        ).toString()}`}
                      />
                    }
                  />
                  <Route path="*" element={<Navigate to="/404" />} />
                </Routes>
              )}
              {!isHierarchyLoading &&
                !hasPredictiveAnalyticsEnabled &&
                hierarchy !== null &&
                noClientSelected && (
                  <Locked
                    title="Select a specific client to view AI Staffing advisor"
                    texts={[
                      "This page provides analytics tailored to specific clients. Please select a client from the dropdown to view relevant data.",
                    ]}
                  />
                )}
              {!isHierarchyLoading &&
                !hasPredictiveAnalyticsEnabled &&
                !noClientSelected &&
                hierarchy !== null &&
                (() => {
                  const results = searchHierarchyAcrossProducts(hierarchy, globalFilters);
                  const entity =
                    results?.name?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
                    results?.name?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
                    results?.name?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
                    "";
                  return (
                    <Upgrade
                      entity={entity}
                      {...PREDICTIVE_ANALYTICS_IDENTIFIERS.unlockDetails}
                      bannerSrc={AiStaffingUpsellBanner}
                      bannerStatic
                      widgetImages={PA_WIDGET_IMAGES}
                    />
                  );
                })()}
            </Body>
          </>
        )}
        {isDetailedInsightsOpen && (
          <DetailedInsights
            data={insightSelected}
            onClose={() => {
              toggleDetailedInsights(false);
              setInsightSelected(null);
            }}
            personaType={selectedPersonaType}
            selectedPersona={selectedPersona}
            onOrderClick={(row) => {
              const insightId = row?.insight_id || row?.insightId || row?.ID;
              toggleDetailedInsights(false);
              setInsightSelected(null);
              const params = Object.fromEntries([...searchParams]);
              params.view = "recruiter";
              const urlSearchParams = new URLSearchParams(params).toString();
              if (insightId) {
                navigate({
                  pathname: `${PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER}/${insightId}`,
                  search: `?${urlSearchParams}`,
                });
              } else {
                navigate(
                  {
                    pathname: `${PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER}/no-insight`,
                    search: `?${urlSearchParams}`,
                  },
                  { state: { rowData: row } }
                );
              }
            }}
          />
        )}
        <Routes>
          <Route
            path={PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER}
            element={
              <Settings
                onClose={() => {
                  const search = stripLocalFilterParams(searchParams).toString();
                  navigate({
                    pathname: activeTab?.route || PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER,
                    search: search ? `?${search}` : "",
                  });
                }}
              />
            }
          />
        </Routes>
        {isDemoClient && (
          <ModelTrust isOpen={showModelTrustPopup} onClose={() => setShowModelTrustPopup(false)} />
        )}
      </PredictiveAnalyticsContainer>
    </ThemeProvider>
  );
};

export default PredictiveAnalytics;
