import React, { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useSearchParams, Route, Routes, Outlet, useLocation, useNavigate } from "react-router-dom";

import {
  Wrapper,
  MainAppContainer,
  EmptyContainer,
  ContentContainer
} from "./styles";

import NavBar from "../NavBar";
import MainContent from "../MainContent";
import Loader from "../common/Loader";
import Sidebar from "../Sidebar"
import Reports from "../../pages/Reports";
import ErrorPage from "../../pages/Error";

import {
  handleFetchAndSaveAccessToken,
  fetchHierarchyData,
  fetchEntityCountData,
  fetchLookerEmbededURL,
  fetchLookerAccessToken,
  removeItemFromLocalStorage,
  getItemFromLocalStorage,
  setKeyValueLocalStorage,
} from "../../helpers/commonHelper";

import CURRENCY_LIST_OBJ from "../../constants/currenciesList";

import {
  getEntityCountPayload,
  getPageType,
  getTokenExpirationTime,
  JOB_OPTIONS,
  getLookerFilterWithoutDashboardId,
  hasGlobalFiltersChanged,
  doesFilterExistForParams,
  processHierarchyData,
  hasFilterBeenChangedOrApplied,
  hasFilterLevelChanged,
  doesFilterIdExist,
  doesDefaultFilterExist,
  hasFiltersChangedInSavedFilter
} from "./helpers";
import {
  LOOKER_FILTER_KEYS,
  CURRENCY_KEYS,
  LOOKER_FILTER_INITIAL_VALUES,
  EXCHANGE_VISIBILITY,
  DEVICE_SIZES_PX,
  DASHBOARD_MAP,
  LOOKER_USER_ID_KEY,
  USERNAME_LS_KEY,
  MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY,
  TIMEZONE_LS_KEY,
  LOCAL_STORAGE_KEY,
} from "../../constants/AppConstants";
import { saveLookerAccessToken, getLookerAccessToken } from "../../helpers/authHelper";
import { useFetchCIFFields } from "../../api/reports";
import HamburgerMenu from "../common/HamburgerMenu";
import { useFetchFilters } from "../../api/filters";
import { filterApiUtil } from "../NavBar/helpers";
import Mixpanel from "../../services/MixPanel";
import mixpanel from "mixpanel-browser";
import { getAdvancedFiltersFromFilters } from "../../pages/Programmatic/helpers";
import { toFilterExpression } from "../../utils/helpers"
import { getUserAndOtherAttributes } from "../../utils/helpers";
import { CAREER_SITE_ROUTE, CRM_ROUTE, CRM_ROUTE_IDENTIFIER, MARKET_INSIGHTS_ROUTE, UNIFIED_VIEW_ROUTE } from "../../constants/AppRoutes";
import MarketInsights from "../../pages/MarketInsights";
import CareerSite from "../../pages/CareerSite";
import CRM from "../../pages/CRM";
import UnifiedView from "../../pages/UnifiedView";

const usePrevLocation = (location) => {
  const prevLocRef = useRef(location)
  useEffect(() => {
    prevLocRef.current = location
  }, [location])

  return prevLocRef.current
}

function MainApp() {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation()
  let navigate = useNavigate();

  const prevLocation = usePrevLocation(location)
  const [embedURL, setEmbedURL] = useState("");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [dashboards, setDashboards] = useState(null);
  const [isDataLoaded, toggleDataLoaded] = useState(false)
  const [lookerFilter, setLookerFilter] = useState(null);
  const [username, setUsername] = useState("");
  const [localWidgetFilters, setLocalWidgetFilters] = useState(null);
  const [viewMoreDb, setViewMoreDb] = useState(null);
  const supportedCurrencies = Object.keys(CURRENCY_LIST_OBJ);
  const [primaryCurrency, setPrimaryCurrency] = useState(CURRENCY_KEYS.DOLLAR);
  const [entityCountData, setEntityCountData] = useState(null);
  const [timezone, setTimezone] = useState(null);
  const [showPublisherFilter, setShowPublisherFilter] = useState(true);
  const [exchangeVisibility, setExchangeVisibility] = useState(EXCHANGE_VISIBILITY.NA);
  const [jobGroupDetails, setJobGroupDetails] = useState(null);
  const [isHamburgerMenuOpen, setIsHamburgerMenuOpen] = useState(false);
  const [dbDetails, setDbDetails] = useState(null);
  const [additionalDashboards, setAdditionalDashboards] = useState(null);
  const [currentDashboardId, setCurrentDashboardId] = useState(null);
  const [viewMode, setViewMode] = useState("");
  const [isDefaultFilterApplied, toggleDefaultFilterApplied] = useState(false);

  const showMarketInsights = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.SHOW_MARKET_INSIGHTS) || "false");
  const marketInsightsDashboardId = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.MARKET_INSIGHTS_DASHBOARD_ID) || "null");
  const crmDashboardId = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.CRM_DASHBOARD_ID) || "null");

  useFetchCIFFields(lookerFilter?.[LOOKER_FILTER_KEYS.CLIENT_ID]);

  const {
    data: { data: filters } = {},
    isLoading: isFiltersLoading,
  } = useFetchFilters()

  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
  } = lookerFilter || {};

  async function fetchAndSaveLookerAccessToken() {
    if (!getLookerAccessToken()) {
      const lookerAccessToken = await fetchLookerAccessToken()
      if (!!lookerAccessToken?.authToken) {
        saveLookerAccessToken(lookerAccessToken.authToken)
      }
      if (!!lookerAccessToken?.userId) {
        setKeyValueLocalStorage(LOOKER_USER_ID_KEY, lookerAccessToken.userId)
      }
      if (!!lookerAccessToken?.userName) {
        setKeyValueLocalStorage(USERNAME_LS_KEY, lookerAccessToken.userName)
        setKeyValueLocalStorage(MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.USER_NAME, lookerAccessToken.userName)
        setUsername(lookerAccessToken.userName)
      }
    } else if (getItemFromLocalStorage(USERNAME_LS_KEY)) {
      setUsername(getItemFromLocalStorage(USERNAME_LS_KEY))
    }
  }

  const getOtherEmbeddedURLParams = (params) => {
    if (location.pathname === "/") {
      const dashboardId =
        params[LOOKER_FILTER_KEYS.DASHBOARD_ID] !== marketInsightsDashboardId
          ? params[LOOKER_FILTER_KEYS.DASHBOARD_ID]
          : "";
      setSearchParams({
        ...params,
        ...(!!params[LOOKER_FILTER_KEYS.DASHBOARD_ID] && { dashboardId }),
        isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
      });

      return {
        ...(!!params[LOOKER_FILTER_KEYS.DASHBOARD_ID] && { dashboardId }),
        isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
      };
    }
    if (location.pathname === MARKET_INSIGHTS_ROUTE) {
      setSearchParams({
        ...params,
        dashboardId: marketInsightsDashboardId,
        isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
      });

      return {
        dashboardId: marketInsightsDashboardId,
        isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
      };
    }
    if (location.pathname === CRM_ROUTE) {
      setSearchParams({
        ...params,
        dashboardId: crmDashboardId,
        isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
      });

      return {
        dashboardId: crmDashboardId,
        isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
      };
    }
    setSearchParams({
      ...params,
      ...(!!params[LOOKER_FILTER_KEYS.DASHBOARD_ID] && {
        dashboardId: params[LOOKER_FILTER_KEYS.DASHBOARD_ID],
      }),
      isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
    });

    return {
      ...(!!params[LOOKER_FILTER_KEYS.DASHBOARD_ID] && {
        dashboardId: params[LOOKER_FILTER_KEYS.DASHBOARD_ID],
      }),
      isCustomDashboard: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] || false,
    };
  };

  async function getEmbeddedURL(params) {
    try {
      const filters = getLookerFilterWithoutDashboardId(params)
      const paramsToPass = {
        ...(params[LOOKER_FILTER_KEYS.CLIENT_ID] && {
          clientIds: params[LOOKER_FILTER_KEYS.CLIENT_ID],
        }),
        ...(params[LOOKER_FILTER_KEYS.AGENCY_ID] && {
          agencyIds: params[LOOKER_FILTER_KEYS.AGENCY_ID],
        }),
        ...(params[LOOKER_FILTER_KEYS.CURRENCY_RATE] && {
          currencyRate: params[LOOKER_FILTER_KEYS.CURRENCY_RATE],
        }),
        ...(!!Object.entries(filters || {})?.length && { filters: new URLSearchParams(filters).toString() }),
        ...getOtherEmbeddedURLParams(params)
      };
      console.log("Calling embed url api", paramsToPass)
      const lookerEmbedData = await fetchLookerEmbededURL(paramsToPass);
      setEmbedURL(lookerEmbedData.embedUrl);
      setDashboards(lookerEmbedData.dashboards);
      setPrimaryCurrency(lookerEmbedData.primaryCurrency.toLowerCase());
      setTimezone(lookerEmbedData.timezone);
      setKeyValueLocalStorage(TIMEZONE_LS_KEY, lookerEmbedData.timezone)
      setShowPublisherFilter(lookerEmbedData.showPublisherFilter);
      setExchangeVisibility(lookerEmbedData.exchangeVisibility);
      setAdditionalDashboards(lookerEmbedData.additionalDashboards);
      if (lookerEmbedData?.showMarketInsights){
        localStorage.setItem(LOCAL_STORAGE_KEY.SHOW_MARKET_INSIGHTS, JSON.stringify(lookerEmbedData?.showMarketInsights))
      }
      if (lookerEmbedData?.dashboards?.marketInsights?.id){
        localStorage.setItem(LOCAL_STORAGE_KEY.MARKET_INSIGHTS_DASHBOARD_ID, JSON.stringify(lookerEmbedData?.dashboards?.marketInsights?.id));
      }
      if (lookerEmbedData?.dashboards?.crm?.id){
        localStorage.setItem(LOCAL_STORAGE_KEY.CRM_DASHBOARD_ID, JSON.stringify(lookerEmbedData?.dashboards?.crm?.id));
      }
    } catch (e) {
      console.log("Error in getting embedded url", e)
      throw new Error("Error in getting embedded url")
    }
  }

  async function getHierarchyData() {
    const hierarchyData = await fetchHierarchyData();
    const processedData = processHierarchyData(hierarchyData)
    setHierarchyData(processedData);
  }

  async function getEntityCount({
    agencyId,
    clientId,
    campaignId,
    jobGroupId,
  }) {
    const payload = getEntityCountPayload({
      agencyId,
      clientId,
      campaignId,
      jobGroupId,
    });
    const pageType = getPageType({
      clientId,
      campaignId,
      jobGroupId,
    });
    const entityCountData = await fetchEntityCountData(payload, pageType);
    setEntityCountData(entityCountData);
  }

  useEffect(() => {
    const THIRTY_MINUTES = 30 * 60 * 1000;

    // Function to check token validity and refresh if needed
    const checkTokenValidityAndRefresh = async () => {
      const accessToken = localStorage.getItem("accessToken");

      // Check if the access token exists
      if (!accessToken) {
        // Handle the case where there's no access token (e.g., user needs to log in)
        await handleFetchAndSaveAccessToken();
        return;
      }

      // Decode the access token to get the expiration time
      const tokenExpirationTime = getTokenExpirationTime(accessToken);

      const timeDiff = tokenExpirationTime - Date.now();

      // Check if the token is expired or about to expire (within the next 10 minutes)
      if (timeDiff <= THIRTY_MINUTES && timeDiff > 0) {
        try {
          removeItemFromLocalStorage("accessToken");
          await handleFetchAndSaveAccessToken();
        } catch (error) {
          // Handle the error (e.g., user needs to reauthenticate)
          console.error("Failed to refresh access token:", error);
        }
      }
    };

    // Initialize the timer to check token validity every 10 minutes
    const tokenRefreshInterval = setInterval(
      checkTokenValidityAndRefresh,
      THIRTY_MINUTES
    );

    // Clear the interval when the component unmounts
    return () => clearInterval(tokenRefreshInterval);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        toggleDataLoaded(false);
        const params = Object.fromEntries([...searchParams]);
        await handleFetchAndSaveAccessToken();
        await fetchAndSaveLookerAccessToken()
        await getEmbeddedURL(params);
        toggleDataLoaded(true);
        await getHierarchyData();
      } catch (error) {
        console.log(error);
        navigate("/error");
      } finally {
      }
    };
    if (!hierarchyData) {
      fetchData();
    }
  }, []);

  (() => {
    if (hierarchyData) {
      const params = Object.fromEntries([...searchParams]);

      localStorage.removeItem(
        MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.INSTANCE_NAME
      );
      localStorage.removeItem(
        MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CLIENT_NAME
      );
      localStorage.removeItem(
        MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CAMPAIGN_NAME
      );
      localStorage.removeItem(
        MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.JOB_GROUP_NAME
      );

      const selectedAgencyOption =
        hierarchyData &&
        hierarchyData.find(
          (agencyOption) =>
            agencyOption.id === params[LOOKER_FILTER_KEYS.AGENCY_ID]
        );

      if (!!selectedAgencyOption) {
        localStorage.setItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.INSTANCE_NAME,
          selectedAgencyOption.name
        );
      }

      const selectedClientOption =
        selectedAgencyOption &&
        selectedAgencyOption.clients.find(
          (clientOption) =>
            clientOption.id === params[LOOKER_FILTER_KEYS.CLIENT_ID]
        );

      if (!!selectedClientOption) {
        localStorage.setItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CLIENT_NAME,
          selectedClientOption.name
        );
      }

      const selectedCampaignOption =
        selectedClientOption &&
        selectedClientOption.campaigns.find(
          (campaignOption) =>
            campaignOption.id === params[LOOKER_FILTER_KEYS.CAMPAIGN_ID]
        );

      if (!!selectedCampaignOption) {
        localStorage.setItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.CAMPAIGN_NAME,
          selectedCampaignOption.name
        );
      }

      const selectedJobGroupOption =
        selectedCampaignOption &&
        selectedCampaignOption.jobGroups.find(
          (jobGroupOption) =>
            jobGroupOption.id === params[LOOKER_FILTER_KEYS.JOB_GROUP_ID]
        );

      if (!!selectedJobGroupOption) {
        localStorage.setItem(
          MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.JOB_GROUP_NAME,
          selectedJobGroupOption.name
        );
      }

      localStorage.setItem(
        MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.TIMEFRAME,
        params[LOOKER_FILTER_KEYS.DATE] || "this month"
      );
    }
  })();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = Object.fromEntries([...searchParams]);
        toggleDataLoaded(false)
        await getEmbeddedURL(params);
        toggleDataLoaded(true);
      } catch (error) {
        console.log(error);
        navigate("/error");
      } finally {
      }
    }
    if ((location.pathname !== prevLocation?.pathname) && (location.pathname === "/" || location.pathname === MARKET_INSIGHTS_ROUTE || location.pathname === CRM_ROUTE)) {
      setEmbedURL("")
      fetchData()
    }
  }, [location, prevLocation, searchParams])

  useEffect(() => {
    if (!!hierarchyData) {
      getEntityCount({ agencyId, clientId, campaignId, jobGroupId });
    }
  }, [agencyId, clientId, campaignId, jobGroupId, hierarchyData]);

  useEffect(() => {
    if (!dashboards || !filters || isFiltersLoading) return

    const params = Object.fromEntries([...searchParams]);
    console.log("Search params in main app", params)
    if (!params[LOOKER_FILTER_KEYS.DASHBOARD_ID] && !!dashboards) {
      params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = (window.location.pathname === MARKET_INSIGHTS_ROUTE || window.location.pathname === CRM_ROUTE ) ?  "" :  dashboards?.[DASHBOARD_MAP.client]?.id;
      setSearchParams(params)
      return
    }
    let dbs = Object.values(dashboards).map(item => item.id)
    if (!!additionalDashboards?.length) {
      dbs.push(...additionalDashboards.map(item => item.id))
    }
    const isCorrectDbInParams = dbs.includes(params[LOOKER_FILTER_KEYS.DASHBOARD_ID])
    if (!isCorrectDbInParams) {
      setSearchParams({
        ...params,
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboards?.[DASHBOARD_MAP.client].id
      })
      return
    }

    const defaultFilter = doesDefaultFilterExist(filters, location)
    console.log("Default filter", defaultFilter)
    if (!!defaultFilter && (!params[LOOKER_FILTER_KEYS.AGENCY_ID]) && !isDefaultFilterApplied) {
      console.log("Applying default filter", defaultFilter)
      filterApiUtil({
        option: "select",
        payload: defaultFilter,
        navigate,
        searchParams
      })
      toggleDefaultFilterApplied(true)
      return
    }

    const filterWithIdInParams = doesFilterIdExist(filters, params[LOOKER_FILTER_KEYS.FILTER_ID], location)
    if (!!params[LOOKER_FILTER_KEYS.FILTER_ID] && !filterWithIdInParams) {
      console.log("clearing filter id in main app")
      const paramsCopy = { ...params }
      delete paramsCopy[LOOKER_FILTER_KEYS.FILTER_ID]
      setSearchParams(paramsCopy)
      return
    }

    // const exisingFilter = doesFilterExistForParams(filters, params, location)
    // console.log("Existing filter", exisingFilter)
    // if (!!exisingFilter) {
    //   if (!params[LOOKER_FILTER_KEYS.FILTER_ID] || (!!params[LOOKER_FILTER_KEYS.FILTER_ID] && params[LOOKER_FILTER_KEYS.FILTER_ID] !== exisingFilter.filterId)) {
    //     console.log("Applying existing filter", exisingFilter)
    //     filterApiUtil({
    //       option: "select",
    //       payload: exisingFilter,
    //       navigate,
    //       searchParams
    //     })
    //     return
    //   }
    // }

    setLookerFilter(lf => {
      if (!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
        setViewMode("new")
      } else if (hasFilterBeenChangedOrApplied(lf, params)) {
        setViewMode("")
      } else if (hasGlobalFiltersChanged(lf, params)) {
        setViewMode("update")
      }
      // else if (hasFilterLevelChanged(lf, params)) {
      // if (!!exisingFilter) {
      //   setViewMode("")
      // } else {
      //   setViewMode("new")
      // }
      // }
      // else if (hasGlobalFiltersChanged(lf, params)) {
      //   setViewMode("update")
      // }
      else {
        setViewMode("")
      }
      return {
        ...LOOKER_FILTER_INITIAL_VALUES,
        ...params,
        theme: params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] === "true" ? "custom_dashboard_theme" : ""
      }
    });
    setLocalWidgetFilters({
      ...LOOKER_FILTER_INITIAL_VALUES,
      ...params
    });
  }, [searchParams, dashboards, filters, location, additionalDashboards, isDefaultFilterApplied, isFiltersLoading]);

  useEffect(() => {
    window.onmessage = (event) => {
      console.log("window message", event.data)
      if (event.data?.type === "localFilter") {
        console.log("Parent received successfully in main content.", event);
        console.log("Updating dashboard local filters", event.data.payload);
        setLocalWidgetFilters(lwf => ({ ...lwf, ...event.data.payload }));
      }
      if (event.data?.type === "viewMore") {
        console.log("View more", event.data);
        setViewMoreDb(event.data?.widget);
        // toggleDialog(true);
      }
      if (event.data?.type === "viewMoreLink") {
        console.log("View more link", event.data);
        const params = Object.fromEntries([...searchParams]);
        const urlSearchParams = "?" + new URLSearchParams(params).toString();
        setDbDetails(event.data?.widget);
        navigate({
          pathname: '/detailed-insights',
          search: urlSearchParams,
        });
      }
      if (event.data?.type === "trackMixPanelEvent") {
        console.log("MixPanel Event Data", event.data);
        const { eventName, eventProps } = event.data;
        Mixpanel.trackEvent(eventName, {
          ...eventProps,
        });
      }
      if (event.data?.type === "viewMoreJQ") {
        console.log("View more link Job quality", event.data);
        const params = Object.fromEntries([...searchParams]);
        const urlSearchParams = "?" + new URLSearchParams(params).toString();
        navigate({
          pathname: '/job-quality',
          search: urlSearchParams,
        });
      }
      if (event.data?.type === "filter") {
        let agencyId, clientId, campaignId, jobGroupId, jobGroupName;
        console.log("event data ", event.data)
        if (
          !!event.data.payload[LOOKER_FILTER_KEYS.CAMPAIGN_ID] ||
          !!event.data.payload[LOOKER_FILTER_KEYS.CLIENT_ID]
        ) {
          campaignId = event.data.payload[LOOKER_FILTER_KEYS.CAMPAIGN_ID];
          clientId = event.data.payload[LOOKER_FILTER_KEYS.CLIENT_ID];
          console.log("client", clientId, "campaign", campaignId)
          if (!!clientId) {
            for (let item of hierarchyData) {
              const clients = item.clients;
              const client = clients.find((cl) => cl.id === clientId)
              if (!!client) {
                agencyId = item.id;
                break
              }
            }
          }
          if (!!campaignId) {
            for (let item of hierarchyData) {
              const clients = item.clients;
              const client = clients.find((cl) => {
                const campaigns = cl.campaigns;
                return !!campaigns.find((c) => c.id === campaignId);
              });
              if (!!client) {
                clientId = client.id;
                agencyId = item.id;
                break;
              }
            }
          }
          console.log({ clientId, agencyId, campaignId });
          console.log("Updating global filters", event.data);
          const params = Object.fromEntries([...searchParams]);
          console.log("Existing filter params", params);
          if ((!!agencyId && !!clientId) || !!campaignId) {
            setSearchParams({
              ...params,
              [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
              [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
              ...(!!campaignId && { [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId }),
            });
          }
        } else if (!!event.data.payload[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
          console.log("event data", event.data)
          jobGroupId = event.data.payload[LOOKER_FILTER_KEYS.JOB_GROUP_ID];
          for (const agency of hierarchyData) {
            for (const client of agency.clients) {
              for (const campaign of client.campaigns) {
                const jobGroup = campaign.jobGroups.find(
                  (group) => group.id === jobGroupId
                );
                if (jobGroup) {
                  agencyId = agency.id;
                  clientId = client.id;
                  campaignId = campaign.id;
                  jobGroupName = jobGroup.name
                  break;
                }
              }
            }
          }
          const params = Object.fromEntries([...searchParams]);
          console.log("Existing filter params", params);
          console.log("params", { clientId, agencyId, campaignId, jobGroupId, jobGroupName })
          if (!!clientId && !!agencyId && !!campaignId && !!jobGroupId) {
            if (event.data.payload?.type === JOB_OPTIONS[0].title) {
              const params = Object.fromEntries([...searchParams]);
              const urlSearchParams = "?" + new URLSearchParams(params).toString();
              const jgDetails = {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
                [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
                [LOOKER_FILTER_KEYS.DATE]: params[LOOKER_FILTER_KEYS.DATE] || "this month",
                [LOOKER_FILTER_KEYS.CURRENCY_RATE]: params[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
                jobGroupName
              }
              setJobGroupDetails({ ...jgDetails })
              if (window.innerWidth < DEVICE_SIZES_PX.MOBILE) {
                navigate({
                  pathname: "jobs-breakdown",
                  search: urlSearchParams,
                  state: jgDetails
                });
              }
            } else if (event.data.payload?.type === JOB_OPTIONS[1].title) {
              setSearchParams({
                ...params,
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
                [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
              });
            }

          }
        }
      }
    };
    return () => {
      window.onmessage = null;
    };
  }, [dashboards, hierarchyData, navigate, searchParams]);

  useEffect(() => {
    setCurrentDashboardId(lookerFilter?.[LOOKER_FILTER_KEYS.DASHBOARD_ID]);
  }, [lookerFilter]);

  const getCurrentUADashboardId = () => {
    return dashboards?.[DASHBOARD_MAP.client]?.id;
  }

  const getWebViewDashboardList = useCallback(() => {
    const UA_DASHBOARD = {
      name: "Programmatic Analytics",
      id: getCurrentUADashboardId(),
      iconName: currentDashboardId === getCurrentUADashboardId() ? "main-dashboard-active" : 'main-dashboard-inactive',
      isActive: currentDashboardId === getCurrentUADashboardId(),
    };
    if (!additionalDashboards) {
      return [UA_DASHBOARD];
    }
    const additionalDashboardsWebView = additionalDashboards.map(
      (dashboardObj) => ({
        ...dashboardObj,
        isActive: currentDashboardId === dashboardObj?.id,
        iconName:
          getCurrentUADashboardId() === dashboardObj?.id
            ? "custom-dashboard-active"
            : "custom-dashboard-inactive",
      })
    );
    return [UA_DASHBOARD].concat(additionalDashboardsWebView);
  }, [additionalDashboards, currentDashboardId, getCurrentUADashboardId]);

  const getMobileViewDashboardList = useCallback(() => {
    const UA_DASHBOARD = {
      name: "Programmatic Analytics",
      id: getCurrentUADashboardId(),
      iconName:
        currentDashboardId === getCurrentUADashboardId() &&
          !window.location.pathname.includes("reports") &&  !window.location.pathname.includes("market-insights")
          ? "main-dashboard-hamburger-active"
          : "main-dashboard-hamburger-inactive",
      isActive:
        currentDashboardId === getCurrentUADashboardId() &&
        !window.location.pathname.includes("reports") &&  !window.location.pathname.includes("market-insights"),
      iconStyle: {
        width: "19px",
        height: "19px",
        marginRight: "0.5rem",
        cursor: "pointer",
      },
    };
    if (!additionalDashboards) {
      return [UA_DASHBOARD];
    }
    const additionalDashboardsMobileView = additionalDashboards.map(
      (dashboardObj) => ({
        ...dashboardObj,
        isActive:
          currentDashboardId === dashboardObj?.id &&
          !window.location.pathname.includes("reports"),
        iconName:
          currentDashboardId === dashboardObj?.id &&
            !window.location.pathname.includes("reports")
            ? "custom-dashboard-hamburger-active"
            : "custom-dashboard-hamburger-inactive",
        iconStyle: {
          width: "19px",
          height: "19px",
          marginRight: "0.5rem",
        },
      })
    );
    return [UA_DASHBOARD].concat(additionalDashboardsMobileView);
  }, [additionalDashboards, currentDashboardId, getCurrentUADashboardId]);

  const isCurrentDashboardUADashboard = useMemo(() => {
    if (!dashboards) {
      return true;
    }

    const UADashboardList = Object.values(dashboards).map(
      (dashboardObj) => dashboardObj.id
    );
    return UADashboardList.includes(currentDashboardId);
  }, [currentDashboardId, dashboards]);

  const isNavbarFilterVisible = useMemo(() => {
    if (!dashboards || !hierarchyData || !embedURL) {
      return false;
    }
    if (!!hierarchyData && isCurrentDashboardUADashboard) {
      return true;
    }
    return false;
  }, [dashboards, hierarchyData, isCurrentDashboardUADashboard, embedURL]);

  const handleUpdateDashboard = (dashboardId, route) => {
    const params = new URLSearchParams(searchParams);
    params.set(LOOKER_FILTER_KEYS.DASHBOARD_ID, dashboardId);
    const isAdditional = additionalDashboards?.find(
      (item) => item?.id === dashboardId
    );
    params.set(LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD, !!isAdditional);
    if (!!params.get(LOOKER_FILTER_KEYS.FILTER_ID)) {
      params.delete(LOOKER_FILTER_KEYS.FILTER_ID);
    }
    if (!!isAdditional) {
      Mixpanel.trackEvent("Custom Dashboard Opened", {});
    }
    navigate({
      pathname: route,
      search: params.toString(),
    });
  };

  const onAdvancedFilterChange = (advancedFilters, advancedFilterOptions) => {
    const params = Object.fromEntries([...searchParams])
    const filterId = params[LOOKER_FILTER_KEYS.FILTER_ID];
    const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(filterId, filters, params)
    if (!!filterId) {
      const advFiltersInFilter = getAdvancedFiltersFromFilters(filterId, filters)
      if (!!advFiltersInFilter?.length) {
        if (!!advancedFilters?.length && !!advancedFilterOptions?.length) {
          const advFiltersApplied = advancedFilters.map(item => ({ ...advancedFilterOptions.find(opt => opt.name === item.key), value: item.value }))
          const isAdvancedFiltersSame = (advFiltersApplied?.length === advFiltersInFilter?.length) && advFiltersInFilter.every(item => {
            const [key] = Object.entries(item)[0]
            const entry = advFiltersApplied.find(i => i.filter === key)
            if (!!entry) {
              const expr = toFilterExpression(item, advancedFilterOptions)
              return entry.value === expr.value
            }
            return false
          })
          const isSame = isAdvancedFiltersSame && !hasGlobalFiltersChanged
          setViewMode(isSame ? "" : "update")
        } else {
          setViewMode("update")
        }
      } else if (!!advancedFilters?.length) {
        setViewMode("update")
      } else if (hasGlobalFiltersChanged) {
        setViewMode("update")
      } else {
        setViewMode("")
      }
    }
  }

  return (
    <MainAppContainer>
      <NavBar
        hierarchyData={hierarchyData}
        lookerFilter={lookerFilter}
        username={username}
        dashboards={dashboards}
        supportedCurrencies={supportedCurrencies}
        primaryCurrency={primaryCurrency}
        timezone={timezone}
        exchangeVisibility={exchangeVisibility}
        setIsHamburgerMenuOpen={setIsHamburgerMenuOpen}
        isHamburgerMenuOpen={isHamburgerMenuOpen}
        isNavbarFilterVisible={isNavbarFilterVisible}
        filters={filters}
      />
      <Wrapper>
        <Sidebar dashboardList={getWebViewDashboardList()} updateDashboard={handleUpdateDashboard} dashboards={dashboards} />
        <ContentContainer>
          <Routes>
            <Route path="/reports/*" element={<Reports
              showPublisherFilter={showPublisherFilter}
              hierarchyData={hierarchyData}
              embedUrl={embedURL}
              viewMode={viewMode}
              views={filters}
              exchangeVisibility={exchangeVisibility}
              lookerFilter={lookerFilter}
              onAdvancedFilterChange={onAdvancedFilterChange}
            />} />
            {!!showMarketInsights && <Route
              path={MARKET_INSIGHTS_ROUTE}
              element={
                <MarketInsights
                  username={username}
                  hierarchyData={hierarchyData}
                  viewMode={viewMode}
                  views={filters}
                  dashboards={dashboards}
                  lookerFilter={lookerFilter}
                  embedURL={embedURL}
                />
              }
            />}
            <Route path={CAREER_SITE_ROUTE} element={<CareerSite
              username={username}
              hierarchyData={hierarchyData}
              viewMode={viewMode}
              views={filters}
              dashboards={dashboards}
            />}
            />
            <Route path={CRM_ROUTE_IDENTIFIER} element={<CRM
              username={username}
              hierarchyData={hierarchyData}
              viewMode={viewMode}
              views={filters}
              dashboards={dashboards}
              lookerFilter={lookerFilter}
              embedURL={embedURL}
              localWidgetFilters={localWidgetFilters}
            />}
            />
            {/* <Route path={UNIFIED_VIEW_ROUTE} element={<UnifiedView
              username={username}
              hierarchyData={hierarchyData}
              viewMode={viewMode}
              views={filters}
              dashboards={dashboards}
            />}
            /> */}
            <Route path="/error" element={
              <ErrorPage />
            } />
            <Route path="/*" exact element={<MainContent
              embedURL={embedURL}
              lookerFilter={lookerFilter}
              localWidgetFilters={localWidgetFilters}
              username={username}
              entityCountData={entityCountData}
              hierarchyData={hierarchyData}
              showPublisherFilter={showPublisherFilter}
              viewMoreDb={viewMoreDb}
              setViewMoreDb={setViewMoreDb}
              dashboards={dashboards}
              jobGroupDetails={jobGroupDetails}
              setJobGroupDetails={setJobGroupDetails}
              dbDetails={dbDetails}
              isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}
              viewMode={viewMode}
              views={filters}
              exchangeVisibility={exchangeVisibility}
              onAdvancedFilterChange={onAdvancedFilterChange}
            />} />
          </Routes>
          {
            !isDataLoaded && (
              <EmptyContainer>
                <Loader size="medium" />
              </EmptyContainer>
            )
          }
          {
            (!!isDataLoaded && !!embedURL) && (
              <Outlet />
            )
          }
        </ContentContainer>
        {isHamburgerMenuOpen && <HamburgerMenu setIsHamburgerMenuOpen={setIsHamburgerMenuOpen} updateDashboard={handleUpdateDashboard} dashboardList={getMobileViewDashboardList()} />}
      </Wrapper>
    </MainAppContainer>
  );
}
export default MainApp;
