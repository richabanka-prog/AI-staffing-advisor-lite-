import React, {
  useEffect,
  useState,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { useShallow } from "zustand/react/shallow";
import {
  useSearchParams,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { ChatBot } from "fe-conversation-ai";

import {
  Wrapper,
  MainAppContainer,
  EmptyContainer,
  ContentContainer,
} from "./styles";

import NavBar from "../NavBar";
import Loader from "../common/Loader";
import Sidebar from "../common/Sidebar";
import InsightSidebar from "../InsightSidebar";
import Routes from "../../pages/Routes";

import {
  getItemFromLocalStorage,
  setItemInLocalStorage,
} from "../../helpers/commonHelper";

import {
  hasGlobalFiltersChanged,
  processHierarchyData,
  hasFilterBeenChangedOrApplied,
  hasFiltersChangedInSavedFilter,
  buildEmbedUrlParams,
  buildAccessTokenPayload,
  getWebViewDashboardList,
  hasFilterLevelChanged,
  getWeekStartDay,
  getApiIdentifierKey,
} from "./helpers";
import {
  LOOKER_FILTER_KEYS,
  LOOKER_FILTER_INITIAL_VALUES,
  DASHBOARD_MAP,
  USERNAME_LS_KEY,
  TIMEZONE_LS_KEY,
  PRODUCTS_MAP,
  PROGRAMMATIC_IDENTIFIERS,
  UNIFIED_VIEW_IDENTIFIERS,
  CURRENCY_KEYS,
  SEEN_ROADMAP_FEATURES_LS_KEY,
  SIDEBAR_EXPANSION_LS_KEY,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  MARKET_INSIGHTS_IDENTIFIERS,
  EXCHANGE_VISIBILITY_LS_KEY,
  EXCHANGE_VISIBILITY_VALUES,
  UA_PRODUCT_ID,
  IDENTITY_PROVIDER_LS_KEY,
  EMAIL_LS_KEY,
  ACCESS_TOKEN_LS_KEY,
} from "../../constants/AppConstants";
import { useFetchFilters } from "../../api/filters";
import { getAdvancedFiltersFromFilters } from "../../pages/Programmatic/helpers";
import { toFilterExpression } from "../../utils/helpers";
import {
  EMBED_URL_REFRETCH_ROUTES,
  MARKET_INSIGHTS_ROUTE,
  NOT_FOUND_ROUTE,
  PROGRAMMATIC_ROUTE,
  SCHEDULES_ROUTE,
  ROADMAP_ROUTE,
  COMPETITOR_INSIGHTS_ROUTE,
  MEDIA_PLANNER_ROUTE_IDENTIFIER,
  MEDIA_PLANNER_ROUTE,
  CONVERSATIONAL_AI_FEEDBACK_ROUTE,
  CHATBOT_ANALYTICS_ROUTE,
  PUBLISHER_ANALYTICS_ROUTE,
  HIRING_ANALYTICS_ROUTE,
} from "../../constants/AppRoutes";
import {
  useFetchAccessToken,
  useFetchEmbeddedUrl,
  useFetchHierarchies,
  useFetchLookerAccessToken,
  useFetchProducts,
  useFetchUserMetadata,
} from "../../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import Mixpanel from "../../services/MixPanel";
import { getSections } from "../common/Sidebar/helpers";
import { useFetchRoadmapFeatures } from "../../api/roadmap";
import { CONVERSATIONAL_BOT_ID } from "../../constants/Environment";
import { getAccessToken } from "../../services/apis";
import { logoutAndValidate } from "../../helpers/authHelper";
import ChatbotAnalytics from "../../pages/ChatbotAnalytics";

const JobFeedInjestion = lazy(() => import("../../pages/JobFeedInjestion"));
const MediaPlanner = lazy(() => import("../../modules/mediaplanner"));

const usePrevLocation = (location) => {
  const prevLocRef = useRef(location);
  useEffect(() => {
    prevLocRef.current = location;
  }, [location]);

  return prevLocRef.current;
};

function MainApp() {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation();
  let navigate = useNavigate();

  const {
    products,
    metadata,
    hierarchy,
    views,
    weekStartForAccounts,
    demoAccounts,
    setApiDashboards,
    setApiDurationTimer,
    setIsFirstLoad,
    setHierarchy,
    setMetadata,
    setViews,
    // setTimezone,
    setUsername,
    // setPublisherFilter,
    // setPrimaryCurrency,
    // setExchangeVisibility,
    // setShowMarketInsights,
    // setShowCompetitorInsights,
    setWeekStart,
    setAccountCount,
    setWeekStartForAccounts,
    setIsDemoDashboard,
    setDetailedInsightsFigmaLinks,
    setFilterWidgetApiKey,
    setCanUpdatePredictiveAnalyticsSettings,
    setReports,
    setPredictiveAnalyticsPermissions,
    setDemoAccounts,
    setDemoDashboards,
    setShowInsights
  } = useGlobalDataStore();

  const {
    globalFilters,
    currentProduct,
    setGlobalFilters,
    setCurrentProduct,
    // embedUrl,
    // setEmbedUrl,
    setViewMode,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      // apiDashboards: state.apiDashboards,
      // filterWidgetApiKey: state.filterWidgetApiKey,
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
      setGlobalFilters: state.setGlobalFilters,
      setCurrentProduct: state.setCurrentProduct,
      setViewMode: state.setViewMode,
    }))
  );

  const prevLocation = usePreviousLocation(location);
  // const [lookerFilter, setLookerFilter] = useState(null);
  // const [localWidgetFilters, setLocalWidgetFilters] = useState(null);
  // const [isHamburgerMenuOpen, setIsHamburgerMenuOpen] = useState(false);
  // const [currentDashboardId, setCurrentDashboardId] = useState(null);
  const [roadmapIframeDetails, setRoadmapIframeDetails] = useState(null);
  const [seenRoadmapFeatures, setSeenRoadmapFeatures] = useState([]);
  const [unseenRoadmapFeaturesCount, setUnseenRoadmapFeaturesCount] = useState(0);
  const [isSidebarExpanded, toggleSidebarExpanded] = useState(false);
  const [showInsightSidebar, setShowInsightSidebar] = useState(false);
  const [isChatbotOpen, toggleChatbot] = useState(false);
  const [isChatbotOpenInitially, setIsChatbotOpenInitially] = useState(true);
  const prevFilters = useRef(null);
  // const apiTimer = useRef({
  //   embedUrl: null,
  //   userMetadata: null,
  //   hierarchy: null,
  //   embeddedDashboard: null
  // })

  useFetchAccessToken(buildAccessTokenPayload());

  const { data: { data: lookerAccessToken } = {} } =
    useFetchLookerAccessToken();

  const {
    data: { data: productsRes = [] } = {},
    isError: productsError,
    status: productsStatus,
    isLoading: isProductsLoading,
  } = useFetchProducts();

  const {
    data: { data: userMetadata = null } = {},
    isLoading: isUserMetadataLoading,
    status: userMetadataStatus,
  } = useFetchUserMetadata();

  // const {
  //   data: { data: embeddedUrl } = {},
  //   isFetching: isEmbedUrlLoading,
  //   isError: isEmbedUrlError,
  //   refetch: refetchEmbedUrl,
  //   status: embedUrlStatus,
  // } = useFetchEmbeddedUrl(
  //   getApiIdentifierKey(currentProduct),
  //   buildEmbedUrlParams(currentProduct, Object.fromEntries([...searchParams]))
  // );

  const hierarchyRes = useFetchHierarchies(products);

  const { data: { data: filtersData = [] } = {}, isLoading: isFiltersLoading } =
    useFetchFilters();

  const isRoadmapRoute = location.pathname === ROADMAP_ROUTE;
  const isRoadmapFeatureEnabled = !!userMetadata?.showRoadmapFeature;

  const { data: roadmapFeatures } = useFetchRoadmapFeatures({
    disable: !isRoadmapFeatureEnabled,
  });

  // move this logic to navbar
  const email = getItemFromLocalStorage(EMAIL_LS_KEY);
  const isConvAIFeedbackRoute = location.pathname === CONVERSATIONAL_AI_FEEDBACK_ROUTE;
  const isProgrammaticRoute = location.pathname === PROGRAMMATIC_ROUTE;
  const isInsightsFeatureEnabled = (isProgrammaticRoute || isConvAIFeedbackRoute) && (!!userMetadata?.showInsights || email?.endsWith("@joveo.com"))

  const isMediaPlannerRoute = location.pathname.includes(
    MEDIA_PLANNER_ROUTE_IDENTIFIER
  );

  useEffect(() => {
    setGlobalFilters(searchParams);
  }, [searchParams]);

  useEffect(() => {
    const roadmapFeatureIds = roadmapFeatures?.data?.content?.map(
      (item) => item.id
    );
    const seenRoadmapFeatures =
      JSON.parse(getItemFromLocalStorage(SEEN_ROADMAP_FEATURES_LS_KEY)) || [];
    setUnseenRoadmapFeaturesCount(
      roadmapFeatureIds?.filter((id) => !seenRoadmapFeatures.includes(id))
        .length
    );
  }, [roadmapFeatures, seenRoadmapFeatures]);

  useEffect(() => {
    if (!!products?.length) {
      const currentRoute = products.find(
        (item) => location.pathname === item.route
      );
      const params = Object.fromEntries([...searchParams]);
      if (!!currentRoute) {
        if (!currentProduct) {
          setCurrentProduct(currentRoute);
          return;
        }
        setCurrentProduct(currentRoute);
        // if (
        //   !Object.keys(params || {})?.length ||
        //   !params[LOOKER_FILTER_KEYS.DASHBOARD_ID]
        // ) {
        //   if (!!dashboards) {
        //     setSearchParams({
        //       ...params,
        //       [LOOKER_FILTER_KEYS.DASHBOARD_ID]:
        //         dashboards?.[currentRoute.dashboardMapIdentifierKey]?.id || "",
        //     });
        //   }
        //   return;
        // }
      } else {
        const sections = [...getSections(metadata?.additionalDashboards || [], products, globalFilters)];
        console.log({ sections })
        const selected = sections
          .flatMap((item) => item.options)
          .find((item) => {
            if (!!item?.isActive) return item.isActive(location);
            return true;
          });
        if (!currentProduct) {
          setCurrentProduct(
            selected?.route === MARKET_INSIGHTS_ROUTE
              ? location.pathname.includes(COMPETITOR_INSIGHTS_ROUTE)
                ? { ...selected, ...COMPETITOR_INSIGHTS_IDENTIFIERS }
                : { ...selected, ...MARKET_INSIGHTS_IDENTIFIERS }
              : selected
          );
        }
        else if (selected?.display !== currentProduct?.display) {
          setCurrentProduct(selected);
        }
        else if (selected?.title !== currentProduct?.title) {
          setCurrentProduct(selected);
        }
      }
    }
  }, [
    searchParams,
    location,
    products,
    globalFilters,
    metadata?.additionalDashboards,
    currentProduct,
    setSearchParams,
  ]);

  useEffect(() => {
    if (!!userMetadata && !metadata) {
      setMetadata(userMetadata);
      setItemInLocalStorage(TIMEZONE_LS_KEY, userMetadata.timezone);
      setPublisherFilter(userMetadata.showPublisherFilter);
      setExchangeVisibility(userMetadata.exchangeVisibility);
      setAdditionalDashboards(userMetadata.additionalDashboards);
      setShowMarketInsights(userMetadata?.showMarketInsights);
      setShowCompetitorInsights(userMetadata?.showCompetitorInsights);
      setShowInsights(userMetadata?.showInsights);
      setAccountCount(userMetadata?.accountCount || 0);
      setWeekStartForAccounts(userMetadata?.weekStartDays);
      setIsDemoDashboard(!!userMetadata?.isDemoDashboard);
      setDetailedInsightsFigmaLinks(userMetadata?.detailedInsightsFigmaLinks || {});
      setApiDashboards(userMetadata?.apiDashboards || {})
      setPredictiveAnalyticsPermissions(userMetadata?.predictiveAnalyticsPermissions || [])
      setFilterWidgetApiKey(userMetadata?.filterWidgetApiKey || "")
      setCanUpdatePredictiveAnalyticsSettings(userMetadata?.canUpdatePredictiveAnalyticsSettings || false)
      setReports(userMetadata?.reports || [])
      setDemoAccounts(userMetadata?.demoAccounts || [])
      setDemoDashboards(userMetadata?.demoApiDashboards || {})
    }
    if (
      !!userMetadata &&
      (userMetadata?.primaryCurrency.toLowerCase() !== CURRENCY_KEYS.DOLLAR ||
        userMetadata.exchangeVisibility === EXCHANGE_VISIBILITY_VALUES.OPEN)
    ) {
      setSearchParams((prev) => {
        const params = Object.fromEntries([...prev]);
        const jaxValue = getItemFromLocalStorage(EXCHANGE_VISIBILITY_LS_KEY);
        const jaxValueFromParams =
          params[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY];
        if (!jaxValueFromParams) {
          params[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] =
            jaxValue || EXCHANGE_VISIBILITY_VALUES.CLOSE;
        }
        return !!params[LOOKER_FILTER_KEYS.CURRENCY_RATE]
          ? params
          : {
            ...params,
            [LOOKER_FILTER_KEYS.CURRENCY_RATE]:
              userMetadata.primaryCurrency.toLowerCase(),
          };
      });
    }
  }, [userMetadata, setSearchParams, metadata]);

  // useEffect(() => {
  //   if (!embedUrl) {
  //     if (!!currentProduct) {
  //       if (!!Object.keys(dashboards || {})?.length) {
  //         if (EMBED_URL_REFRETCH_ROUTES.includes(location.pathname)) {
  //           const dashboardId = searchParams.get(
  //             LOOKER_FILTER_KEYS.DASHBOARD_ID
  //           );
  //           if (!!dashboardId) {
  //             if (
  //               currentProduct.productKey ===
  //               PROGRAMMATIC_IDENTIFIERS.productKey
  //             ) {
  //               if (dashboards?.[currentProduct.dashboardMapIdentifierKey]?.id) {
  //                 refetchEmbedUrl({ throwOnError: true, cancelRefetch: true });
  //               }
  //             } else if (
  //               dashboards?.[currentProduct.dashboardMapIdentifierKey]?.id ===
  //               dashboardId
  //             ) {
  //               refetchEmbedUrl({ throwOnError: true, cancelRefetch: true });
  //             }
  //           }
  //         }
  //       }
  //     }
  //   }
  // }, [location.pathname, currentProduct, searchParams, dashboards, embedUrl]);

  useEffect(() => {
    if (!!lookerAccessToken?.userName) {
      setUsername(lookerAccessToken.userName);
    } else if (getItemFromLocalStorage(USERNAME_LS_KEY)) {
      setUsername(getItemFromLocalStorage(USERNAME_LS_KEY));
    }
  }, [lookerAccessToken]);

  useEffect(() => {
    if (productsStatus === "success") {
      if (!!productsError) {
        navigate(NOT_FOUND_ROUTE);
      } else if (!!productsRes?.length) {
        setProducts(
          productsRes
            .filter((item) => !!PRODUCTS_MAP[item])
            .map((item) => PRODUCTS_MAP[item])
        );
      } else if (!productsRes?.length) {
        navigate(NOT_FOUND_ROUTE);
      }
    }
  }, [productsRes, productsError, productsStatus]);

  // useEffect(() => {
  //   if (!!isEmbedUrlError) {
  //     navigate("/error");
  //   } else if (!!embeddedUrl) {
  //     setEmbedUrl(embeddedUrl.embedUrl);
  //   }
  // }, [embeddedUrl, isEmbedUrlError]);

  useEffect(() => {
    const isValid =
      !!hierarchyRes?.length &&
      hierarchyRes.every((item) => item.status === "success") &&
      hierarchyRes.some((item) => !!item?.data?.data?.data?.length) &&
      !hierarchy;
    if (isValid) {
      const processedData = processHierarchyData(hierarchyRes, products);
      setHierarchy(processedData);
    }
  }, [hierarchyRes, products, hierarchy]);

  useEffect(() => {
    if (!!filtersData?.length) {
      setViews(filtersData);
    }
  }, [filtersData]);

  useEffect(() => {
    if (!views || isFiltersLoading || !currentProduct || !hierarchy) return;

    const params = Object.fromEntries([...searchParams]);
    if (!Object.keys(params).length) return;
    console.log("Search params in main app", params);

    // let dbs = Object.values(dashboards).map((item) => item.id);
    // if (!!additionalDashboards?.length) {
    //   dbs.push(...additionalDashboards.map((item) => item.id));
    // }
    // const dbId = !!params[LOOKER_FILTER_KEYS.DASHBOARD_ID]
    //   ? decodeURIComponent(params[LOOKER_FILTER_KEYS.DASHBOARD_ID])
    //   : "";
    // const isCorrectDbInParams = dbs.includes(dbId);
    // if (!isCorrectDbInParams) {
    //   const dashboardId = (() => {
    //     if (location.pathname.includes(MARKET_INSIGHTS_ROUTE))
    //       return dashboards?.[DASHBOARD_MAP.marketInsights].id;
    //     if (location.pathname.includes(COMPETITOR_INSIGHTS_ROUTE))
    //       return dashboards?.[DASHBOARD_MAP.competitorInsights].id;
    //     if (location.pathname.includes(MEDIA_PLANNER_ROUTE)) {
    //       const product = Object.entries(PRODUCTS_MAP).find(([key, value]) => value.route === defaultRoute);
    //       if (!!product?.[1]) {
    //         return dashboards?.[product?.[1]?.dashboardMapIdentifierKey].id;
    //       }
    //       return dashboards?.[DASHBOARD_MAP?.client].id;
    //     }
    //     return dashboards?.[DASHBOARD_MAP.client].id;
    //   })();
    //   setSearchParams({
    //     ...params,
    //     [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId,
    //   });
    //   return;
    // }

    const productHierarchy = hierarchy[PROGRAMMATIC_IDENTIFIERS?.productKey]?.length
      ? hierarchy[PROGRAMMATIC_IDENTIFIERS?.productKey]
      : hierarchy[currentProduct?.productKey]

    if (!!productHierarchy?.length && (!params?.[LOOKER_FILTER_KEYS.ACCOUNT_ID])) {
      const accountDetails = {
        ...params,
        [LOOKER_FILTER_KEYS.ACCOUNT_ID]: productHierarchy?.[0]?.id,
        [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: productHierarchy?.[0]?.subAccounts?.[0]?.id || "",
        [LOOKER_FILTER_KEYS.AGENCY_ID]: productHierarchy?.[0]?.subAccounts?.[0]?.agencyId || "",
      }
      setSearchParams(accountDetails)
      // const defaultFilter = getDefaultFilter({ filters: views, product: currentProduct, dashboards });
      // if (!!defaultFilter) {
      //   filterApiUtil({
      //     option: "select",
      //     payload: defaultFilter,
      //     navigate,
      //     searchParams,
      //     dashboards
      //   });
      // } else {
      //   const accountDetails = {
      //     ...params,
      //     [LOOKER_FILTER_KEYS.ACCOUNT_ID]: productHierarchy?.[0]?.id,
      //     [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: productHierarchy?.[0]?.subAccounts?.[0]?.id || "",
      //     [LOOKER_FILTER_KEYS.AGENCY_ID]: productHierarchy?.[0]?.subAccounts?.[0]?.agencyId || "",
      //   }
      //   setSearchParams(accountDetails)
      // }
      return
    }

    // setLookerFilter({
    //   ...LOOKER_FILTER_INITIAL_VALUES,
    //   ...params,
    //   theme:
    //     params[LOOKER_FILTER_KEYS.CUSTOM_DASHBOARD] === "true"
    //       ? "custom_dashboard_theme"
    //       : "",
    // });
    // setLocalWidgetFilters({
    //   ...LOOKER_FILTER_INITIAL_VALUES,
    //   ...params,
    // });
    const weekStart = getWeekStartDay(params, metadata?.weekStartDays);
    setWeekStart(weekStart);
  }, [
    searchParams,
    // dashboards,
    views,
    hierarchy,
    // additionalDashboards,
    isFiltersLoading,
    currentProduct,
    metadata?.weekStartDays,
  ]);

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    const prev = prevFilters.current;
    if (!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
      setViewMode("new");
    } else if (hasFilterBeenChangedOrApplied(prev, params)) {
      setViewMode("");
    } else if (hasGlobalFiltersChanged(prev, params, currentProduct)) {
      if (!hasFilterLevelChanged(prev, params, currentProduct)) {
        setViewMode("update");
      } else {
        setViewMode("new");
        const paramsCopy = { ...params };
        delete paramsCopy[LOOKER_FILTER_KEYS.FILTER_ID];
        setSearchParams(paramsCopy);
      }
    } else {
      setViewMode("");
    }
    prevFilters.current = params;
  }, [searchParams, currentProduct]);

  // useEffect(() => {
  //   setCurrentDashboardId(globalFilters?.[LOOKER_FILTER_KEYS.DASHBOARD_ID]);
  // }, [globalFilters]);

  // useEffect(() => {
  //   if (location.pathname !== prevLocation.pathname) {
  //     if (EMBED_URL_REFRETCH_ROUTES.includes(location.pathname)) {
  //       setEmbedUrl("");
  //     }
  //   }
  // }, [location.pathname, prevLocation, setEmbedUrl]);

  useEffect(() => {
    if (!!window?.clarity) {
      const email = localStorage.getItem("email");
      console.log("Identifying user by email", email);
      if (!!email) {
        window.clarity("identify", email, null, null, email);
      }
    }
    const sidebarExpansion =
      getItemFromLocalStorage(SIDEBAR_EXPANSION_LS_KEY) || "false";
    toggleSidebarExpanded(sidebarExpansion === "true");
  }, []);

  // const isCurrentDashboardUADashboard = useMemo(() => {
  //   if (!dashboards) {
  //     return true;
  //   }

  //   const UADashboardList = Object.values(dashboards).map(
  //     (dashboardObj) => dashboardObj.id
  //   );
  //   return UADashboardList.includes(currentDashboardId);
  // }, [currentDashboardId, dashboards]);

  const isNavbarFilterVisible = useMemo(() => {
    if (!metadata || !hierarchy) return false;
    if (location.pathname === SCHEDULES_ROUTE) return false;
    if (location.pathname === HIRING_ANALYTICS_ROUTE) return false;
    if (location.pathname === PUBLISHER_ANALYTICS_ROUTE) return false;
    if (!!hierarchy && isCurrentDashboardUADashboard) return true;
    if (location.pathname === UPGRADE_ROUTE) return true;
    if (location.pathname === CHATBOT_ANALYTICS_ROUTE) return true;
    return false;
  }, [hierarchy, location, metadata]);

  // move this to sidebar
  const handleUpdateDashboard = (dashboardId, route) => {
    const params = Object.fromEntries([...searchParams]);
    params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = dashboardId;
    const isAdditional = metadata?.additionalDashboards?.find(
      (item) => item?.id === dashboardId
    );
    if (!!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
      delete params[LOOKER_FILTER_KEYS.FILTER_ID];
    }
    if (!!isAdditional) {
      Mixpanel.trackEvent("Custom Dashboard Opened", {});
    }

    if (location.pathname === route) {
      setTimeout(() => {
        setSearchParams({
          ...params,
        });
      }, 100);
    } else {
      setEmbedUrl("");
      setTimeout(() => {
        navigate({
          pathname: route,
          search: "?" + new URLSearchParams(params).toString(),
        });
      }, 0);
    }
  };

  const onAdvancedFilterChange = useCallback(
    (advancedFilters, advancedFilterOptions) => {
      const params = Object.fromEntries([...searchParams]);
      const filterId = params[LOOKER_FILTER_KEYS.FILTER_ID];
      const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(
        filterId,
        views,
        params
      );
      if (!!filterId) {
        const advFiltersInFilter = getAdvancedFiltersFromFilters(
          filterId,
          views,
          advancedFilterOptions
        );
        if (!!advFiltersInFilter?.length) {
          if (!!advancedFilters?.length && !!advancedFilterOptions?.length) {
            const advFiltersApplied = advancedFilters.map((item) => ({
              ...advancedFilterOptions.find((opt) => opt.name === item.key),
              value: item.value,
            }));
            const isAdvancedFiltersSame =
              advFiltersApplied?.length === advFiltersInFilter?.length &&
              advFiltersInFilter.every((item) => {
                const [key] = Object.entries(item)[0];
                const entry = advFiltersApplied.find((i) => i.filter === key);
                if (!!entry) {
                  const expr = toFilterExpression(item, advancedFilterOptions);
                  return entry.value === expr.value;
                }
                return false;
              });
            const isSame = isAdvancedFiltersSame && !hasGlobalFiltersChanged;
            setViewMode(isSame ? "" : "update");
          } else {
            setViewMode("update");
          }
        } else if (!!advancedFilters?.length) {
          setViewMode("update");
        } else if (hasGlobalFiltersChanged) {
          setViewMode("update");
        } else {
          setViewMode("");
        }
      }
    },
    [views, searchParams, setViewMode]
  );

  const handleUnauthorizedFromBot = async () => {
    const payload = {
      email: getItemFromLocalStorage(EMAIL_LS_KEY),
      productId: UA_PRODUCT_ID,
    };

    const identityProvider = getItemFromLocalStorage(IDENTITY_PROVIDER_LS_KEY);
    if (!!identityProvider) {
      payload['identityProvider'] = identityProvider
    }

    try {
      const response = await getAccessToken(payload);
      if (response?.data?.accessToken) {
        setItemInLocalStorage(ACCESS_TOKEN_LS_KEY, response.data.accessToken)
      }
    } catch (error) {
      console.log({ error })
      logoutAndValidate();
    }
  }

  const defaultRoute = (() => {
    if (!products?.length) return "";
    const programmatic = products.find(
      (item) => item?.productKey === PROGRAMMATIC_IDENTIFIERS.productKey
    );
    const overview = products.find(
      (item) => item?.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey
    );
    if (!!programmatic) return programmatic.route;
    if (!!overview) return overview.route;
    return products[0].route;
  })();

  const convAiRedirectParams = {
    conversationId: searchParams.get("conversationId"),
    messageId: searchParams.get("messageId")
  }

  const conversationChatbotAPIVersion = (() => {
    if (!demoAccounts?.length || !globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID]) return "v1";
    return demoAccounts.includes(globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID]) ? "v4" : "v1";
  })()

  return (
    <MainAppContainer>
      <Wrapper isSidebarExpanded={isSidebarExpanded}>
        <NavBar
          // setIsHamburgerMenuOpen={setIsHamburgerMenuOpen}
          // isHamburgerMenuOpen={isHamburgerMenuOpen}
          isNavbarFilterVisible={isNavbarFilterVisible}
          roadmapIframeDetails={roadmapIframeDetails}
          setRoadmapIframeDetails={setRoadmapIframeDetails}
          isRoadmapFeatureEnabled={isRoadmapFeatureEnabled}
          unseenRoadmapFeaturesCount={unseenRoadmapFeaturesCount}
          isInsightsFeatureEnabled={isInsightsFeatureEnabled}
          onCopilotSelect={() => toggleChatbot(!isChatbotOpen)}
        />
        {!isRoadmapRoute ? (
          <Sidebar
            dashboardList={getWebViewDashboardList({
              currentDashboardId: globalFilters?.[LOOKER_FILTER_KEYS.DASHBOARD_ID],
              currentUADashboardId: metadata?.dashboards?.[DASHBOARD_MAP.client]?.id,
              additionalDashboards: metadata?.additionalDashboards || [],
            })}
            updateDashboard={handleUpdateDashboard}
            // dashboards={metadata?.dashboards || []}
            expanded={isSidebarExpanded}
            handleSidebarToggle={() => {
              toggleSidebarExpanded((sb) => {
                setItemInLocalStorage(SIDEBAR_EXPANSION_LS_KEY, !sb);
                return !sb;
              });
            }}
          />
        ) : (
          <InsightSidebar
            onClose={() => setShowInsightSidebar(false)}
            params={searchParams}
          />
        )}
        <ContentContainer
          isSidebarExpanded={isSidebarExpanded}
          doesHaveFilters={
            !!(
              location?.pathname === PROGRAMMATIC_ROUTE ||
              location?.pathname.startsWith(MARKET_INSIGHTS_ROUTE)
            )
          }
          isRoadmapRoute={!!isRoadmapRoute}
        >
          <Routes>
            <Route
              path={SMP_JOB_INGESTION_ROUTE_IDENTIFIER}
              element={
                <Suspense
                  fallback={
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <Loader size="medium" />
                    </div>
                  }
                >
                  <JobFeedInjestion />
                </Suspense>
              }
            />

            <Route
              path={`${MEDIA_PLANNER_ROUTE}/*`}
              element={
                <Suspense
                  fallback={
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <Loader size="medium" />
                    </div>
                  }
                >
                  <MediaPlanner />
                </Suspense>
              }
            />
            <Route path={SCHEDULES_ROUTE} element={<Schedules />} />
            <Route path={STAFFING_ANALYTICS_ROUTE} element={<StaffingAnalytics />} />
            <Route
              path={`${MARKET_INSIGHTS_ROUTE}/*`}
              element={<MarketInsights />}
            />
            <Route
              path={SOCIAL_ANALYTICS_ROUTE}
              element={<SocialAnalytics />}
            />
            <Route
              path={`${PREDICTIVE_ANALYTICS_ROUTE}/*`}
              element={<PredictiveAnalytics />}
            />
            <Route
              path={CAMPAIGN_MARGIN_ROUTE}
              element={
                <TooltipProvider>
                  <Toaster />
                  <CampaignManager />
                </TooltipProvider>
              }
            />
            <Route
              path={APPLY_ANALYTICS_ROUTE}
              element={
                <ApplyAnalytics />
              }
            />
            <Route
              path={CAREER_SITE_ROUTE}
              element={
                <CareerAndJobSite
                  viewMode={viewMode}
                  localWidgetFilters={localWidgetFilters}
                />
              }
            />
            <Route
              path={CRM_ROUTE}
              element={
                <CRM
                  viewMode={viewMode}
                  localWidgetFilters={localWidgetFilters}
                />
              }
            />
            <Route
              path={CAREER_SITE_ROUTE}
              element={
                <CareerAndJobSite localWidgetFilters={localWidgetFilters} />
              }
            />
            <Route
              path={CRM_ROUTE}
              element={<CRM localWidgetFilters={localWidgetFilters} />}
            />
            <Route
              path={UNIFIED_VIEW_ROUTE}
              element={<UnifiedView localWidgetFilters={localWidgetFilters} />}
            />
            <Route
              path={JOB_SITE_ROUTE}
              element={
                <CareerAndJobSite localWidgetFilters={localWidgetFilters} />
              }
            />
            <Route
              path={CHATBOT_ANALYTICS_ROUTE}
              element={<ChatbotAnalytics />}
            />
            <Route path={ERROR_ROUTE} element={<ErrorPage />} />
            <Route
              path={ROADMAP_ROUTE}
              element={
                <Roadmap
                  roadmapFeatures={roadmapFeatures}
                  roadmapIframeDetails={roadmapIframeDetails}
                  setRoadmapIframeDetails={setRoadmapIframeDetails}
                  setSeenRoadmapFeatures={setSeenRoadmapFeatures}
                />
              }
            />
            <Route path="reports/*" element={<Reports
              onAdvancedFilterChange={onAdvancedFilterChange}
            />} />
            <Route
              path={`${PROGRAMMATIC_ROUTE}/*`}
              element={
                <MainContent
                  isCurrentDashboardUADashboard={isCurrentDashboardUADashboard}
                  onAdvancedFilterChange={onAdvancedFilterChange}
                  onCopilotOpen={() => toggleChatbot(!isChatbotOpen)}
                />
              }
            />
            <Route
              path={`${CONVERSATIONAL_AI_FEEDBACK_ROUTE}`}
              element={<ConvAIFeedback />}
            />
            {!!products?.length && (
              <Route path="/" exact element={<Nav to={`${defaultRoute}?${searchParams.toString()}`} />} />
            )}
            {!isProductsLoading && !!products?.length && (
              <Route path="*" element={<Navigate to={NOT_FOUND_ROUTE} />} />
            )}
          </Routes>
          {(isProductsLoading || isUserMetadataLoading) &&
            !isMediaPlannerRoute && (
              <EmptyContainer>
                <Loader size="medium" />
              </EmptyContainer>
            )
          }
          {
            (!isProductsLoading || !isUserMetadataLoading) && (
              <Outlet />
            )
          }
          <ChatBot
            botId={CONVERSATIONAL_BOT_ID}
            hierarchy={hierarchy?.[PROGRAMMATIC_IDENTIFIERS?.productKey]}
            redirect={(isConvAIFeedbackRoute) ? {
              conversationId: convAiRedirectParams?.conversationId || " ",
              messageId: convAiRedirectParams?.messageId || ""
            } : null
            }
            entityFilters={{
              "ACCOUNT": globalFilters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "",
              "SUB_ACCOUNT": globalFilters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
              "CLIENT": globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID] || "",
              "CAMPAIGN": globalFilters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || "",
              "JOBGROUP": globalFilters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] || "",
              "CURRENCY": globalFilters?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] || "",
              "DATE": globalFilters?.[LOOKER_FILTER_KEYS.DATE] || "",
              "EXCHANGE_VISIBILITY": globalFilters?.[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] || "",
            }}

            isOpen={(isConvAIFeedbackRoute && !!convAiRedirectParams?.conversationId && isChatbotOpenInitially) ? true : isChatbotOpen}
            onClose={() => {
              toggleChatbot(false)
              setIsChatbotOpenInitially(false)
            }}
            onUnauthorized={handleUnauthorizedFromBot}
          />
        </ContentContainer>
      </Wrapper>
    </MainAppContainer>
  );
}
export default MainApp;