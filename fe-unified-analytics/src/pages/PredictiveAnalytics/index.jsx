import { useState, useEffect, useMemo, useRef } from "react";
import { useShallow } from "zustand/react/shallow";
import {
  useSearchParams,
  Navigate,
  Route,
  Routes,
  createSearchParams,
  useNavigate,
} from "react-router-dom";
import { startOfDay, endOfDay } from "date-fns";

import {
  PredictiveAnalyticsContainer,
  TabsContainer,
  Tab,
  Body,
  EmptyContainer,
  TabsWrapper,
  SettingPersonaWrapper,
} from "./styles";

import Analytics from "./pages/Analytics";
import InsightsRecommendations from "./pages/InsightsRecommendations";
import DetailedInsights from "./pages/DetailedInsights";
import InsightDetailsWrapper from "./pages/InsightDetailsWrapper";
import Settings from "./pages/Settings";
import Subheader from "../../components/common/Subheader";
import Overview from "./pages/Overview";
import Nav from "../Reports/Nav";
import Icon from "../../components/common/Icon";
import PersonaSelectionDropdown from "./pages/Overview/components/PersonaSelectionDropdown";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import {
  PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE,
  PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_INSIGHTS_RECOMMENDATIONS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER,
  PREDICTIVE_ANALYTICS_INSIGHT_DETAILS_ROUTE_IDENTIFIER,
} from "../../constants/AppRoutes";
import { TABS } from "./helpers";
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

const ADECCO_ACCOUNT_ID = "8c1874f4-6ea3-4142-aba6-9f88da695ce0";
const ADECCO_SUBACCOUNT_ID = "0f432f4e-59ae-4ca8-a109-a984396a3150";
const ADECCO_CLIENT_ID = [
  "5362df53-ad63-4c7a-9be1-f2b33fc83e74",
  "78a64614-9ca3-4b42-824c-4aac37237984",
];
const AMS_ACCOUNT_ID = "50630b15-4356-465d-a8ef-ea345c24ab35";
const AMS_SUBACCOUNT_ID = "bde0e863-955b-4b17-bf6e-d2912d089eb3";
const AMS_CLIENT_ID = ["a33582ae-024d-4ead-a666-3e78628758d3"];
const KELLY_CLIENT_ID = ["d1a405ec-3c37-4615-9c27-c3e1e44b73dc"];
import Mixpanel from "../../services/MixPanel";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { appTheme } from "../../styles/theme";
import { getDashboardIdForProduct } from "../../utils/helpers";
import { PERMISSIONS } from "../../constants/Permissions";

const PredictiveAnalytics = () => {
  let [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { username, dashboards, permissions, predictiveAnalyticsPermissions } = useGlobalDataStore(
    useShallow((state) => ({
      username: state.username,
      dashboards: state.dashboards,
      permissions: state.permissions,
      predictiveAnalyticsPermissions: state.canUpdatePredictiveAnalyticsSettings,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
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
  const hasInitializedPersonaRef = useRef(false);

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
    const tab = TABS.find((tab) => tab.route === window.location.pathname.split("/").pop());
    if (tab) {
      setActiveTab(tab);
    }
  }, [window.location.pathname]);

  const isAdecco = useMemo(() => {
    return (
      globalFilters?.accountId === ADECCO_ACCOUNT_ID &&
      globalFilters?.subAccountId === ADECCO_SUBACCOUNT_ID &&
      ADECCO_CLIENT_ID.includes(globalFilters?.clientId)
    );
  }, [globalFilters]);

  const isAMS = useMemo(() => {
    return (
      globalFilters?.accountId === AMS_ACCOUNT_ID &&
      globalFilters?.subAccountId === AMS_SUBACCOUNT_ID &&
      AMS_CLIENT_ID.includes(globalFilters?.clientId)
    );
  }, [globalFilters]);

  const isSettings = useMemo(() => {
    return (
      window.location.pathname.split("/").pop() === PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER
    );
  }, [window.location.pathname]);

  const isKelly = useMemo(() => {
    return KELLY_CLIENT_ID.includes(globalFilters?.clientId);
  }, [globalFilters]);

  const isDemo = useMemo(() => {
    return ["83939934-7213-456c-9afb-6275252bc907"].includes(
      globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]
    );
  }, [globalFilters]);

  const isInnerGroup = useMemo(() => {
    return [
      "255610aa-b5b5-4847-811a-06f0561ef177",
      "132552b8-070f-486a-9abb-c55a51a8d23b",
      "8ee2d026-5a01-4b28-b9c4-bdcedf306918",
    ].includes(globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]);
  }, [globalFilters]);

  const isVitaliaHealth = useMemo(() => {
    return [
      "132552b8-070f-486a-9abb-c55a51a8d23b",
      "8ee2d026-5a01-4b28-b9c4-bdcedf306918",
    ].includes(globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]);
  }, [globalFilters]);

  const isAvionteDummyClient = useMemo(() => {
    return ["10df07ef-6dff-4219-98ce-5064f8d6ebb3"].includes(
      globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]
    );
  }, [globalFilters]);

  const handlePersonaSelect = (personaType, persona) => {
    setSelectedPersonaType(personaType);
    setSelectedPersona(persona);
    setPersonaLabel(PERSONA_LABEL_MAP[personaType] || "Leadership View");

    // Add any additional logic needed when persona changes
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
  console.log("clientDateRange", permissions);
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <PredictiveAnalyticsContainer>
        {!isDetailedInsightsOpen && !isSettings && (
          <>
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  backgroundColor: "#E2E8F0",
                  padding: "8px 12px",
                  borderRadius: "16px",
                }}
              >
                <PersonOutlineOutlinedIcon style={{ fontSize: "16px", color: "#3D4759" }} />
                <span
                  style={{
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#3D4759",
                  }}
                >
                  {PersonalLabel}
                </span>
              </div>
              {activeTab?.route === PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER &&
                clientDateRange?.[0]?.["Max Date"] && (
                  <div
                    style={{
                      marginLeft: "auto",
                      fontSize: "14px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <span style={{ fontWeight: 400 }}>Last updated on: </span>
                    <span style={{ fontWeight: 500 }}>
                      {new Date(clientDateRange[0]["Max Date"]).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                )}
            </div>
            <TabsContainer>
              <TabsWrapper>
                {TABS.map((tab, index) => (
                  <Tab
                    key={tab.title}
                    isActive={activeTab?.title === tab.title}
                    onClick={() => {
                      setLocalFilters(null);
                      const params = Object.fromEntries([...searchParams]);
                      // Insights-only params: clear when switching to Overview or Analytics
                      if (tab.title !== "Insights and recommendations") {
                        delete params.focus_area;
                        delete params.tag;
                      }
                      const urlSearchParams = "?" + new URLSearchParams(params).toString();
                      navigate({
                        pathname: tab.route,
                        search: urlSearchParams,
                      });
                    }}
                  >
                    {tab?.title}
                  </Tab>
                ))}
              </TabsWrapper>
              <SettingPersonaWrapper>
                {
                  // activeTab?.route === PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER && isInnerGroup && showPersonaSelectionDropdown && (
                  isInnerGroup && showPersonaSelectionDropdown && (
                    // <div style={{ marginLeft: "auto", marginRight: "1rem" }}>
                    <PersonaSelectionDropdown
                      recruiters={recruiters}
                      managers={managers}
                      onSelect={handlePersonaSelect}
                      selectedPersonaType={selectedPersonaType}
                      selectedPersona={selectedPersona}
                    />
                    // </div>
                  )
                }
                {!!permissions.includes(PERMISSIONS.PREDICTIVE_ANALYTICS_SETTINGS) && (
                  <Tab
                    // style={{
                    //   marginLeft: activeTab?.route === PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER ? "0" : "auto",
                    // }}
                    isActive={isSettings}
                    onClick={() => {
                      const params = Object.fromEntries([...searchParams]);
                      delete params.focus_area;
                      delete params.tag;
                      const urlSearchParams = "?" + new URLSearchParams(params).toString();
                      navigate({
                        pathname: PREDICTIVE_ANALYTICS_SETTINGS_ROUTE_IDENTIFIER,
                        search: urlSearchParams,
                      });
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <Icon name="settings-filled" height={16} width={16} />
                      Settings
                    </div>
                  </Tab>
                )}
              </SettingPersonaWrapper>
            </TabsContainer>
            <Body>
              {(isAdecco ||
                isAMS ||
                isKelly ||
                isDemo ||
                isInnerGroup ||
                isVitaliaHealth ||
                isAvionteDummyClient) && (
                <Routes>
                  <Route
                    path={PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER}
                    element={
                      <Overview
                        selectedPersonaType={selectedPersonaType}
                        selectedPersona={selectedPersona}
                        onDetailedInsights={(insight) => {
                          if (insight) {
                            setInsightData(insight);
                          }
                          const params = Object.fromEntries([...searchParams]);
                          if (insight?.["Insight Group"] === "focus_area") {
                            params.focus_area = insight["Insight Group Value"];
                          }
                          if (insight?.["Insight Group"] === "tag") {
                            params.tag = insight["Insight Group Value"];
                          }
                          if (insight?.openDetailedView === true && insight?.insight_id) {
                            params.open_insight_id = insight.insight_id;
                          }
                          const urlSearchParams = "?" + new URLSearchParams(params).toString();
                          const route = TABS.find(
                            (t) => t.title === "Insights and recommendations"
                          )?.route;
                          navigate({
                            pathname: route,
                            search: urlSearchParams,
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
                          const params = Object.fromEntries([...searchParams]);
                          const urlSearchParams = "?" + new URLSearchParams(params).toString();
                          const route = TABS.find((t) => t.title === "Analytics")?.route;
                          navigate({
                            pathname: route,
                            search: urlSearchParams,
                          });
                        }}
                      />
                    }
                  />
                  <Route
                    path={PREDICTIVE_ANALYTICS_ANALYTICS_ROUTE_IDENTIFIER}
                    element={
                      <Analytics
                        // filters={localFilters}
                        advancedFilters={analyticsAdvancedFilters}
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
              {!isAdecco &&
                !isAMS &&
                !isKelly &&
                !isDemo &&
                !isInnerGroup &&
                !isVitaliaHealth &&
                !isAvionteDummyClient && (
                  <EmptyContainer>
                    <h1>Predictive analytics is not available for this account/client</h1>
                  </EmptyContainer>
                )}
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
                  const params = Object.fromEntries([...searchParams]);
                  const urlSearchParams = "?" + new URLSearchParams(params).toString();
                  navigate({
                    pathname: activeTab?.route || PREDICTIVE_ANALYTICS_OVERVIEW_ROUTE_IDENTIFIER,
                    search: urlSearchParams,
                  });
                }}
              />
            }
          />
        </Routes>
      </PredictiveAnalyticsContainer>
    </ThemeProvider>
  );
};

export default PredictiveAnalytics;
