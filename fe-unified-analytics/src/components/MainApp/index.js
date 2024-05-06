import React, { useEffect, useState, useRef, useMemo } from "react";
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
  getItemFromLocalStorage,
  setItemInLocalStorage,
} from "../../helpers/commonHelper";

import {
  hasGlobalFiltersChanged,
  processHierarchyData,
  hasFilterBeenChangedOrApplied,
  doesFilterIdExist,
  doesDefaultFilterExist,
  hasFiltersChangedInSavedFilter,
  buildEmbedUrlParams,
  buildAccessTokenPayload,
  handleWindowEvents,
  setMixPanelAttributes,
  getWebViewDashboardList,
  getMobileViewDashboardList
} from "./helpers";
import {
  LOOKER_FILTER_KEYS,
  LOOKER_FILTER_INITIAL_VALUES,
  DASHBOARD_MAP,
  USERNAME_LS_KEY,
  TIMEZONE_LS_KEY,
  LOCAL_STORAGE_KEY,
} from "../../constants/AppConstants";
import { useFetchCIFFields } from "../../api/reports";
import HamburgerMenu from "../common/HamburgerMenu";
import { useFetchFilters } from "../../api/filters";
import { filterApiUtil } from "../NavBar/helpers";
import { getAdvancedFiltersFromFilters } from "../../pages/Programmatic/helpers";
import { toFilterExpression } from "../../utils/helpers"
import { CAREER_SITE_ROUTE, CRM_ROUTE, MARKET_INSIGHTS_ROUTE, SCHEDULES_ROUTE, UNIFIED_VIEW_ROUTE } from "../../constants/AppRoutes";
import MarketInsights from "../../pages/MarketInsights";
import CareerSite from "../../pages/CareerSite";
import CRM from "../../pages/CRM";
import UnifiedView from "../../pages/UnifiedView";
import { useFetchAccessToken, useFetchEmbeddedUrl, useFetchHierarchy, useFetchLookerAccessToken } from "../../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import Schedules from "../../pages/Schedules";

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

  const {
    embedUrl, setEmbedUrl,
    dashboards, setDashboards,
    additionalDashboards, setAdditionalDashboards,
    setHierarchy,
    setTimezone,
    username, setUsername,
    setPublisherFilter,
    setPrimaryCurrency,
    setExchangeVisibility
  } = useGlobalDataStore()

  const {
    globalFilters, setGlobalFilters
  } = useGlobalFiltersStore()

  const prevLocation = usePrevLocation(location)
  const [lookerFilter, setLookerFilter] = useState(null);
  const [localWidgetFilters, setLocalWidgetFilters] = useState(null);
  const [viewMoreDb, setViewMoreDb] = useState(null);
  const [jobGroupDetails, setJobGroupDetails] = useState(null);
  const [isHamburgerMenuOpen, setIsHamburgerMenuOpen] = useState(false);
  const [dbDetails, setDbDetails] = useState(null);
  const [currentDashboardId, setCurrentDashboardId] = useState(null);
  const [viewMode, setViewMode] = useState("");
  const [isDefaultFilterApplied, toggleDefaultFilterApplied] = useState(false);

  const showMarketInsights = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.SHOW_MARKET_INSIGHTS) || "false");
  const marketInsightsDashboardId = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.MARKET_INSIGHTS_DASHBOARD_ID) || "null");
  const crmDashboardId = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.CRM_DASHBOARD_ID) || "null");

  const {
    // data: { data: accessToken } = {},
    isLoading: isAccessTokenLoading,
  } = useFetchAccessToken(buildAccessTokenPayload())

  const {
    data: { data: lookerAccessToken } = {},
  } = useFetchLookerAccessToken()

  const {
    data: { data: embeddedUrl } = {},
    isLoading: isEmbedUrlLoading,
    isError: isEmbedUrlError,
  } = useFetchEmbeddedUrl(buildEmbedUrlParams(Object.fromEntries([...searchParams])))

  const {
    data: { data: hierarchyData } = {},
  } = useFetchHierarchy()

  const {
    data: { data: filters } = {},
    isLoading: isFiltersLoading,
  } = useFetchFilters()

  useFetchCIFFields(globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID]);

  useEffect(() => {
    if (!!lookerAccessToken?.userName) {
      setUsername(lookerAccessToken.userName);
    } else if (getItemFromLocalStorage(USERNAME_LS_KEY)) {
      setUsername(getItemFromLocalStorage(USERNAME_LS_KEY))
    }
  }, [lookerAccessToken])

  useEffect(() => {
    if (!!isEmbedUrlError) {
      navigate("/error")
    } else if (!!embeddedUrl) {
      setEmbedUrl(embeddedUrl.embedUrl);
      setDashboards(embeddedUrl.dashboards);
      setPrimaryCurrency(embeddedUrl.primaryCurrency.toLowerCase());
      setTimezone(embeddedUrl.timezone);
      setItemInLocalStorage(TIMEZONE_LS_KEY, embeddedUrl.timezone)
      setPublisherFilter(embeddedUrl.showPublisherFilter);
      setExchangeVisibility(embeddedUrl.exchangeVisibility);
      setAdditionalDashboards(embeddedUrl.additionalDashboards);
    }
  }, [embeddedUrl, isEmbedUrlError])

  useEffect(() => {
    if (!!hierarchyData?.data?.length) {
      const processedData = processHierarchyData(hierarchyData.data)
      setHierarchy(processedData);
      setMixPanelAttributes(Object.fromEntries([...searchParams]), processedData)
    }
  }, [hierarchyData])

  useEffect(() => {
    setGlobalFilters(searchParams)
  }, [searchParams])


  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const params = Object.fromEntries([...searchParams]);
  //       toggleDataLoaded(false)
  //       await getEmbeddedURL(params);
  //       toggleDataLoaded(true);
  //     } catch (error) {
  //       console.log(error);
  //       navigate("/error");
  //     } finally {
  //     }
  //   }
  // })();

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

  // useEffect(() => {
  //   if (!!hierarchyData) {
  //     getEntityCount({ agencyId, clientId, campaignId, jobGroupId });
  //   if ((location.pathname !== prevLocation?.pathname) && (location.pathname === "/")) {
  //     setEmbedURL("")
  //     fetchData()
  //   }
  // }, [location, prevLocation, searchParams])

  useEffect(() => {
    if (!dashboards || !filters || isFiltersLoading) return

    const params = Object.fromEntries([...searchParams]);
    console.log("Search params in main app", params)
    if (!params[LOOKER_FILTER_KEYS.DASHBOARD_ID] && !!dashboards) {
      params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = window.location.pathname === MARKET_INSIGHTS_ROUTE
        ? "" : dashboards?.[DASHBOARD_MAP.client]?.id || "";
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
      console.log("Clearing filter id in main app")
      const paramsCopy = { ...params }
      delete paramsCopy[LOOKER_FILTER_KEYS.FILTER_ID]
      setSearchParams(paramsCopy)
      return
    }

    setLookerFilter(lf => {
      if (!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
        setViewMode("new")
      } else if (hasFilterBeenChangedOrApplied(lf, params)) {
        setViewMode("")
      } else if (hasGlobalFiltersChanged(lf, params)) {
        setViewMode("update")
      } else {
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
      handleWindowEvents({
        event,
        setLocalWidgetFilters,
        setViewMoreDb,
        setDbDetails,
        navigate,
        searchParams,
        hierarchyData,
        setSearchParams,
        setJobGroupDetails
      })
    }
    return () => {
      window.onmessage = null;
    };
  }, [dashboards, hierarchyData, navigate, searchParams]);

  useEffect(() => {
    setCurrentDashboardId(globalFilters?.[LOOKER_FILTER_KEYS.DASHBOARD_ID]);
  }, [globalFilters]);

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
    if (!dashboards || !hierarchyData || !embedUrl) {
      return false;
    }
    if (!!hierarchyData && isCurrentDashboardUADashboard) {
      return true;
    }
    return false;
  }, [dashboards, hierarchyData, isCurrentDashboardUADashboard, embedUrl]);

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
        setIsHamburgerMenuOpen={setIsHamburgerMenuOpen}
        isHamburgerMenuOpen={isHamburgerMenuOpen}
        isNavbarFilterVisible={isNavbarFilterVisible}
        filters={filters}
      />
      <Wrapper>
        <Sidebar
          dashboardList={getWebViewDashboardList({
            currentDashboardId,
            currentUADashboardId: dashboards?.[DASHBOARD_MAP.client]?.id,
            additionalDashboards
          })}
          updateDashboard={handleUpdateDashboard}
          dashboards={dashboards}
        />
        <ContentContainer>
          <Routes>
            <Route path="/reports/*" element={<Reports
              viewMode={viewMode}
              views={filters}
              onAdvancedFilterChange={onAdvancedFilterChange}
            />} />
            <Route
              path={SCHEDULES_ROUTE}
              element={<Schedules />}
            />
            <Route
              path={MARKET_INSIGHTS_ROUTE}
              element={<MarketInsights />}
            />
            <Route path={CAREER_SITE_ROUTE} element={<CareerSite
              username={username}
              hierarchyData={hierarchyData}
              viewMode={viewMode}
              views={filters}
              dashboards={dashboards}
            />}
            />
            <Route path={CRM_ROUTE} element={<CRM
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
            />
            <Route path="/error" element={
              <ErrorPage />
            } />
            <Route path="/*" exact element={<MainContent
              viewMoreDb={viewMoreDb}
              setViewMoreDb={setViewMoreDb}
              jobGroupDetails={jobGroupDetails}
              setJobGroupDetails={setJobGroupDetails}
              dbDetails={dbDetails}
              isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}
              viewMode={viewMode}
              views={filters}
              onAdvancedFilterChange={onAdvancedFilterChange}
            />} />
          </Routes>
          {
            isEmbedUrlLoading && (
              <EmptyContainer>
                <Loader size="medium" />
              </EmptyContainer>
            )
          }
          {
            (!isEmbedUrlLoading && !!embedUrl) && (
              <Outlet />
            )
          }
        </ContentContainer>
        {
          isHamburgerMenuOpen && (
            <HamburgerMenu
              setIsHamburgerMenuOpen={setIsHamburgerMenuOpen}
              updateDashboard={handleUpdateDashboard}
              dashboardList={getMobileViewDashboardList({
                currentDashboardId,
                currentUADashboardId: dashboards?.[DASHBOARD_MAP.client]?.id,
                additionalDashboards
              })}
            />
          )
        }
      </Wrapper>
    </MainAppContainer>
  );
}
export default MainApp;
