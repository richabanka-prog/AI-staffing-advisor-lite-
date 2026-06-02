import React, { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { useShallow } from "zustand/react/shallow";
import { useSearchParams, Outlet, useLocation, useNavigate } from "react-router-dom";
// import { ChatBot } from "@joveo/fe-analytics-chatbot";

import { PagesContainer, EmptyContainer, Body } from "./styles";

import NavBar from "../components/NavBar";
import Loader from "../components/common/Loader";
import Sidebar from "../components/common/Sidebar";
import Routes from "./routes";
import Fallback from "./Fallback";

import { getItemFromLocalStorage, setItemInLocalStorage } from "../helpers/localStorageHelpers";

import {
  hasGlobalFiltersChanged,
  processHierarchyData,
  hasFilterBeenChangedOrApplied,
  hasFiltersChangedInSavedFilter,
  buildAccessTokenPayload,
  hasFilterLevelChanged,
  getWeekStartDay,
} from "./helpers";
import {
  GLOBAL_FILTER_KEYS,
  LOCAL_STORAGE_KEYS,
  PRODUCTS_MAP,
  PROGRAMMATIC_IDENTIFIERS,
  CURRENCY_KEYS,
  EXCHANGE_VISIBILITY_VALUES,
  UA_PRODUCT_ID,
} from "../constants/AppConstants";
import { useFetchFilters } from "../api/filters";
import { getAdvancedFiltersFromFilters } from "./Programmatic/helpers";
import { toFilterExpression } from "../utils/helpers";
import {
  NOT_FOUND_ROUTE,
  SCHEDULES_ROUTE,
  ROADMAP_ROUTE,
  MEDIA_PLANNER_ROUTE_IDENTIFIER,
  CONVERSATIONAL_AI_FEEDBACK_ROUTE,
  HIRING_ANALYTICS_ROUTE,
  PUBLISHER_ANALYTICS_ROUTE,
} from "../constants/AppRoutes";
import {
  useFetchAccessToken,
  useFetchDashboards,
  useFetchHierarchies,
  useFetchProducts,
  useFetchUserDetails,
  useFetchUserMetadata,
} from "../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../stores/global";
import { useFetchRoadmapFeatures } from "../api/roadmap";
import { CONVERSATIONAL_BOT_ID } from "../constants/Environment";
import { getAccessToken } from "../apiHandlers/common";
import { logoutAndValidate } from "../helpers/authHelpers";
import { PERMISSIONS } from "../constants/Permissions";

const Pages = () => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation();
  let navigate = useNavigate();

  const {
    userDetails,
    products,
    metadata,
    hierarchy,
    views,
    permissions,
    demoAccounts,
    setUserDetails,
    setProducts,
    setDashboards,
    setAdditionalDashboards,
    setDemoAccounts,
    setReports,
    setHierarchy,
    setMetadata,
    setPermissions,
    setViews,
    setWeekStart,
  } = useGlobalDataStore(
    useShallow((state) => ({
      userDetails: state.userDetails,
      products: state.products,
      metadata: state.metadata,
      hierarchy: state.hierarchy,
      views: state.views,
      additionalDashboards: state.additionalDashboards,
      permissions: state.permissions,
      demoAccounts: state.demoAccounts,
      setUserDetails: state.setUserDetails,
      setProducts: state.setProducts,
      setDashboards: state.setDashboards,
      setAdditionalDashboards: state.setAdditionalDashboards,
      setDemoAccounts: state.setDemoAccounts,
      setReports: state.setReports,
      setMetadata: state.setMetadata,
      setHierarchy: state.setHierarchy,
      setPermissions: state.setPermissions,
      setViews: state.setViews,
      setWeekStart: state.setWeekStart,
    }))
  );

  const {
    globalFilters,
    currentProduct,
    dateFormat,
    setGlobalFilters,
    setCurrentProduct,
    setViewMode,
    setDateFormat,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
      dateFormat: state.dateFormat,
      setGlobalFilters: state.setGlobalFilters,
      setCurrentProduct: state.setCurrentProduct,
      setViewMode: state.setViewMode,
      setDateFormat: state.setDateFormat,
    }))
  );

  const [roadmapIframeDetails, setRoadmapIframeDetails] = useState(null);
  const [seenRoadmapFeatures, setSeenRoadmapFeatures] = useState([]);
  const [unseenRoadmapFeaturesCount, setUnseenRoadmapFeaturesCount] = useState(0);
  const [isSidebarExpanded, toggleSidebarExpanded] = useState(false);
  const [isChatbotOpen, toggleChatbot] = useState(false);
  const [isChatbotOpenInitially, setIsChatbotOpenInitially] = useState(true);
  const [copilotQuery, setCopilotQuery] = useState("");
  const prevFilters = useRef(null);

  const {
    data: { data: userDetailsRes = {} } = {},
    isPending: isUserDetailsLoading,
    isError: isUserDetailsError,
  } = useFetchUserDetails();

  const {
    data: { data: productsRes = [] } = {},
    isError: isProductsError,
    status: productsStatus,
    isPending: isProductsLoading,
  } = useFetchProducts();

  const {
    data: { data: userMetadata = null } = {},
    isPending: isUserMetadataLoading,
    isError: isUserMetadataError,
  } = useFetchUserMetadata();

  const {
    data: { data: dashboardsRes = null } = {},
    isPending: isDashboardsLoading,
    isError: isDashboardsError,
  } = useFetchDashboards();

  const hierarchyRes = useFetchHierarchies(products);

  const { data: { data: filtersData = [] } = {}, isPending: isFiltersLoading } = useFetchFilters();

  const isRoadmapRoute = location.pathname === ROADMAP_ROUTE;
  const isRoadmapFeatureEnabled = !!permissions?.includes(PERMISSIONS.ROADMAP_FEATURE);

  const { data: roadmapFeatures } = useFetchRoadmapFeatures({
    disable: !isRoadmapFeatureEnabled,
  });

  useEffect(() => {
    setGlobalFilters(searchParams);
  }, [searchParams]);

  useEffect(() => {
    const roadmapFeatureIds = roadmapFeatures?.data?.content?.map((item) => item.id);
    const seenRoadmapFeatures =
      JSON.parse(getItemFromLocalStorage(LOCAL_STORAGE_KEYS.SEEN_ROADMAP_FEATURES)) || [];
    setUnseenRoadmapFeaturesCount(
      roadmapFeatureIds?.filter((id) => !seenRoadmapFeatures.includes(id)).length
    );
  }, [roadmapFeatures, seenRoadmapFeatures]);

  useEffect(() => {
    if (!!products?.length) {
      const currentRoute = products.find(
        (item) => location.pathname === item.route || (!!item?.isActive && item?.isActive(location))
      );
      const lockedRoute = (() => {
        const prods = Object.values(PRODUCTS_MAP).filter((item) => !!item.isLocked);
        return prods.find((item) =>
          !!item.isActive ? item.isActive(location) : item.route === location.pathname
        );
      })();
      if (!!currentRoute) {
        if (!currentProduct) {
          setCurrentProduct(currentRoute);
          return;
        }
        setCurrentProduct(currentRoute);
      } else if (!!lockedRoute) {
        setCurrentProduct(lockedRoute);
      }
    }
  }, [location, products, currentProduct]);

  useEffect(() => {
    if (!!Object.keys(userDetailsRes)?.length) {
      setUserDetails(userDetailsRes);
      const dateFormat = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.DATE_FORMAT);
      if (!!dateFormat) {
        setDateFormat(dateFormat);
      } else {
        setDateFormat(userDetailsRes?.dateFormat || "YYYY-MM-DD");
      }
    }
  }, [JSON.stringify(userDetailsRes)]);

  useEffect(() => {
    if (!!userMetadata) {
      setMetadata(userMetadata);
      if (userMetadata?.permissions) {
        setPermissions(userMetadata?.permissions);
      }
      if (!!userMetadata?.weekStartDays?.length) {
        const weekStart = getWeekStartDay(globalFilters, userMetadata?.weekStartDays);
        setWeekStart(weekStart);
      }
    }
  }, [userMetadata, globalFilters]);

  useEffect(() => {
    if (productsStatus === "success") {
      if (!!isProductsError) {
        navigate(NOT_FOUND_ROUTE);
        as;
      } else if (!!productsRes?.length) {
        setProducts(
          productsRes.filter((item) => !!PRODUCTS_MAP[item]).map((item) => PRODUCTS_MAP[item])
        );
      } else if (!productsRes?.length) {
        navigate(NOT_FOUND_ROUTE);
      }
    }
  }, [productsRes, isProductsError, productsStatus]);

  useEffect(() => {
    if (!!dashboardsRes && !!Object.keys(dashboardsRes)?.length) {
      setDashboards(dashboardsRes?.accountDashboard || []);
      setAdditionalDashboards(dashboardsRes?.additionalDashboards || []);
      setDemoAccounts(dashboardsRes?.demoAccounts || []);
      setReports(dashboardsRes?.reports || []);
    }
  }, [dashboardsRes]);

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
    if (!views || isFiltersLoading || !currentProduct || !hierarchy || !userDetails) return;

    const params = Object.fromEntries([...searchParams]);
    if (location.pathname == "/") return;

    let paramsToSet = { ...params };
    let shouldSetParams = false;

    if (
      userDetails?.primaryCurrency?.toLowerCase() !== CURRENCY_KEYS.DOLLAR ||
      userDetails?.exchangeVisibility === EXCHANGE_VISIBILITY_VALUES.OPEN
    ) {
      const jaxValue = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EXCHANGE_VISIBILITY);
      const jaxValueFromParams = paramsToSet[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY];
      const currencyFromParams = paramsToSet[GLOBAL_FILTER_KEYS.CURRENCY_RATE];
      if (!jaxValueFromParams) {
        paramsToSet[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] =
          jaxValue || EXCHANGE_VISIBILITY_VALUES.CLOSE;
        shouldSetParams = true;
      }
      if (!currencyFromParams) {
        paramsToSet[GLOBAL_FILTER_KEYS.CURRENCY_RATE] = userDetails.primaryCurrency.toLowerCase();
        shouldSetParams = true;
      }
    }

    const productHierarchy = !!hierarchy?.[currentProduct?.productKey]?.length
      ? hierarchy?.[currentProduct?.productKey]
      : hierarchy?.[PROGRAMMATIC_IDENTIFIERS?.productKey];

    if (!!productHierarchy?.length && !paramsToSet?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID]) {
      const accountDetails = {
        ...paramsToSet,
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: productHierarchy?.[0]?.id,
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: productHierarchy?.[0]?.subAccounts?.[0]?.id || "",
        [GLOBAL_FILTER_KEYS.AGENCY_ID]: productHierarchy?.[0]?.subAccounts?.[0]?.agencyId || "",
      };
      paramsToSet = accountDetails;
      shouldSetParams = true;
    }
    if (shouldSetParams) {
      setSearchParams(paramsToSet);
    }
  }, [
    searchParams,
    views,
    hierarchy,
    isFiltersLoading,
    currentProduct,
    userDetails,
    location.pathname,
  ]);

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    const prev = prevFilters.current;
    if (!params[GLOBAL_FILTER_KEYS.FILTER_ID]) {
      setViewMode("new");
    } else if (hasFilterBeenChangedOrApplied(prev, params)) {
      setViewMode("");
    } else if (hasGlobalFiltersChanged(prev, params, currentProduct)) {
      if (!hasFilterLevelChanged(prev, params, currentProduct)) {
        setViewMode("update");
      } else {
        setViewMode("new");
        const paramsCopy = { ...params };
        delete paramsCopy[GLOBAL_FILTER_KEYS.FILTER_ID];
        setSearchParams(paramsCopy);
      }
    } else {
      setViewMode("");
    }
    prevFilters.current = params;
  }, [searchParams, currentProduct]);

  useEffect(() => {
    const sidebarExpansion =
      getItemFromLocalStorage(LOCAL_STORAGE_KEYS.SIDEBAR_EXPANSION) || "false";
    toggleSidebarExpanded(sidebarExpansion === "true");
  }, []);

  const isNavbarFilterVisible = useMemo(() => {
    if (!metadata || !hierarchy) return false;
    if (location.pathname === SCHEDULES_ROUTE) return false;
    if (location.pathname === HIRING_ANALYTICS_ROUTE) return false;
    if (location.pathname === PUBLISHER_ANALYTICS_ROUTE) return false;
    if (!!hierarchy) return true;
    return false;
  }, [hierarchy, location, metadata]);

  const onAdvancedFilterChange = useCallback(
    (advancedFilters, advancedFilterOptions) => {
      const params = Object.fromEntries([...searchParams]);
      const filterId = params[GLOBAL_FILTER_KEYS.FILTER_ID];
      const hasGlobalFiltersChanged = hasFiltersChangedInSavedFilter(filterId, views, params);
      if (!!filterId) {
        const advFiltersInFilter = getAdvancedFiltersFromFilters(filterId, views);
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
      email: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL),
      productId: UA_PRODUCT_ID,
    };

    const identityProvider = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.IDENTITY_PROVIDER);
    if (!!identityProvider) {
      payload["identityProvider"] = identityProvider;
    }

    try {
      const response = await getAccessToken(payload);
      if (response?.data?.accessToken) {
        setItemInLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN, response.data.accessToken);
      }
    } catch (error) {
      console.log({ error });
      logoutAndValidate();
    }
  };

  const isConvAIFeedbackRoute = location.pathname === CONVERSATIONAL_AI_FEEDBACK_ROUTE;
  const isMediaPlannerRoute = location.pathname.includes(MEDIA_PLANNER_ROUTE_IDENTIFIER);

  const convAiRedirectParams = {
    conversationId: searchParams.get("conversationId"),
    messageId: searchParams.get("messageId"),
  };

  const conversationChatbotAPIVersion = (() => {
    if (demoAccounts?.includes(globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID])) return "v4";
    return "v6";
  })();

  const isError = isUserDetailsError || isProductsError || isUserMetadataError || isDashboardsError;
  const isLoading =
    isUserDetailsLoading || isProductsLoading || isUserMetadataLoading || isDashboardsLoading;

  return (
    <PagesContainer>
      <NavBar
        isNavbarFilterVisible={isNavbarFilterVisible}
        roadmapIframeDetails={roadmapIframeDetails}
        setRoadmapIframeDetails={setRoadmapIframeDetails}
        isRoadmapFeatureEnabled={isRoadmapFeatureEnabled}
        unseenRoadmapFeaturesCount={unseenRoadmapFeaturesCount}
        onCopilotSelect={() => toggleChatbot(!isChatbotOpen)}
      />
      {!isRoadmapRoute && !isProductsError && (
        <Sidebar
          expanded={isSidebarExpanded}
          onSidebarResize={() => {
            toggleSidebarExpanded((sb) => {
              setItemInLocalStorage(LOCAL_STORAGE_KEYS.SIDEBAR_EXPANSION, !sb);
              return !sb;
            });
          }}
        />
      )}
      <Body isSidebarExpanded={isSidebarExpanded} isRoadmapRoute={!!isRoadmapRoute}>
        {!isError && (
          <Routes
            roadmapFeatures={roadmapFeatures}
            roadmapIframeDetails={roadmapIframeDetails}
            setRoadmapIframeDetails={setRoadmapIframeDetails}
            setSeenRoadmapFeatures={setSeenRoadmapFeatures}
            onCopilotOpen={() => toggleChatbot(true)}
            onCopilotQuery={(query) => {
              setCopilotQuery(query);
              toggleChatbot(true);
              const interval = setInterval(() => {
                const consentedEmails = JSON.parse(
                  getItemFromLocalStorage(LOCAL_STORAGE_KEYS.CONSENTED_EMAILS) || "[]"
                );
                const isConsented = consentedEmails?.includes(
                  getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL)
                );
                if (isConsented) {
                  clearInterval(interval);
                  setCopilotQuery("");
                }
              }, 5000);
            }}
          />
        )}
        {isLoading && !isMediaPlannerRoute && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
        {isError && <Fallback />}
        {!isLoading && !isError && <Outlet />}
        {/* <ChatBot
          botId={CONVERSATIONAL_BOT_ID}
          hierarchy={hierarchy?.[PROGRAMMATIC_IDENTIFIERS?.productKey]}
          redirect={
            isConvAIFeedbackRoute
              ? {
                  conversationId: convAiRedirectParams?.conversationId || "",
                  messageId: convAiRedirectParams?.messageId || "",
                }
              : null
          }
          apiVersion={conversationChatbotAPIVersion}
          entityFilters={{
            ACCOUNT: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] || "",
            SUB_ACCOUNT: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] || "",
            CLIENT: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID] || "",
            AGENCY: globalFilters?.[GLOBAL_FILTER_KEYS.AGENCY_ID] || "",
            CAMPAIGN: globalFilters?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] || "",
            JOBGROUP: globalFilters?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] || "",
            CURRENCY: globalFilters?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] || "",
            DATE: globalFilters?.[GLOBAL_FILTER_KEYS.DATE] || "",
            EXCHANGE_VISIBILITY: globalFilters?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] || "",
            DATE_FORMAT: dateFormat || "",
          }}
          newQuery={copilotQuery}
          isOpen={
            isConvAIFeedbackRoute &&
            !!convAiRedirectParams?.conversationId &&
            isChatbotOpenInitially
              ? true
              : isChatbotOpen
          }
          onClose={() => {
            toggleChatbot(false);
            setIsChatbotOpenInitially(false);
          }}
          onUnauthorized={handleUnauthorizedFromBot}
        /> */}
      </Body>
    </PagesContainer>
  );
};
export default Pages;
