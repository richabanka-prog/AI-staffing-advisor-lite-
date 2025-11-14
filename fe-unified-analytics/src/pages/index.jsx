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
  PagesContainer,
  EmptyContainer,
  Body,
} from "./styles";

import NavBar from "../components/NavBar";
import Loader from "../components/common/Loader";
import Sidebar from "../components/common/Sidebar";
import Routes from "./Routes";

import {
  getItemFromLocalStorage,
  setItemInLocalStorage,
} from "../helpers/localStorageHelpers";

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
  LOOKER_FILTER_KEYS,
  USERNAME_LS_KEY,
  TIMEZONE_LS_KEY,
  PRODUCTS_MAP,
  PROGRAMMATIC_IDENTIFIERS,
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
} from "../constants/AppConstants";
import { useFetchFilters } from "../api/filters";
import { getAdvancedFiltersFromFilters } from "./Programmatic/helpers";
import { toFilterExpression } from "../utils/helpers";
import {
  MARKET_INSIGHTS_ROUTE,
  NOT_FOUND_ROUTE,
  PROGRAMMATIC_ROUTE,
  SCHEDULES_ROUTE,
  ROADMAP_ROUTE,
  COMPETITOR_INSIGHTS_ROUTE,
  MEDIA_PLANNER_ROUTE_IDENTIFIER,
  CONVERSATIONAL_AI_FEEDBACK_ROUTE,
} from "../constants/AppRoutes";
import {
  useFetchAccessToken,
  useFetchHierarchies,
  useFetchLookerAccessToken,
  useFetchProducts,
  useFetchUserMetadata,
} from "../api/common";
import { useGlobalDataStore, useGlobalFiltersStore } from "../stores/global";
import { getSections } from "../components/common/Sidebar/helpers";
import { useFetchRoadmapFeatures } from "../api/roadmap";
import { CONVERSATIONAL_BOT_ID } from "../constants/Environment";
import { getAccessToken } from "../apiHandlers/common";
import { logoutAndValidate } from "../helpers/authHelpers";

const Pages = () => {
  let [searchParams, setSearchParams] = useSearchParams();
  let location = useLocation();
  let navigate = useNavigate();

  const {
    products,
    metadata,
    hierarchy,
    views,
    setProducts,
    setHierarchy,
    setMetadata,
    setViews,
    setUsername,
    setWeekStart,
  } = useGlobalDataStore(
    useShallow((state) => ({
      products: state.products,
      metadata: state.metadata,
      hierarchy: state.hierarchy,
      views: state.views,
      setProducts: state.setProducts,
      setMetadata: state.setMetadata,
      setHierarchy: state.setHierarchy,
      setViews: state.setViews,
      setUsername: state.setUsername,
      setWeekStart: state.setWeekStart,
    }))
  );

  const {
    globalFilters,
    currentProduct,
    setGlobalFilters,
    setCurrentProduct,
    setViewMode,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
      setGlobalFilters: state.setGlobalFilters,
      setCurrentProduct: state.setCurrentProduct,
      setViewMode: state.setViewMode,
    }))
  );

  const [roadmapIframeDetails, setRoadmapIframeDetails] = useState(null);
  const [seenRoadmapFeatures, setSeenRoadmapFeatures] = useState([]);
  const [unseenRoadmapFeaturesCount, setUnseenRoadmapFeaturesCount] = useState(0);
  const [isSidebarExpanded, toggleSidebarExpanded] = useState(false);
  const [isChatbotOpen, toggleChatbot] = useState(false);
  const [isChatbotOpenInitially, setIsChatbotOpenInitially] = useState(true);
  const prevFilters = useRef(null);

  useFetchAccessToken(buildAccessTokenPayload());

  const {
    data: { data: lookerAccessToken } = {}
  } = useFetchLookerAccessToken();

  const {
    data: { data: productsRes = [] } = {},
    isError: productsError,
    status: productsStatus,
    isLoading: isProductsLoading,
  } = useFetchProducts();

  const {
    data: { data: userMetadata = null } = {},
    isLoading: isUserMetadataLoading,
  } = useFetchUserMetadata();

  const hierarchyRes = useFetchHierarchies(products);

  const {
    data: { data: filtersData = [] } = {},
    isLoading: isFiltersLoading
  } = useFetchFilters();

  const isRoadmapRoute = location.pathname === ROADMAP_ROUTE;
  const isRoadmapFeatureEnabled = !!userMetadata?.showRoadmapFeature;

  const { data: roadmapFeatures } = useFetchRoadmapFeatures({
    disable: !isRoadmapFeatureEnabled,
  });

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
      if (!!currentRoute) {
        if (!currentProduct) {
          setCurrentProduct(currentRoute);
          return;
        }
        setCurrentProduct(currentRoute);
      } else {
        const sections = [...getSections(metadata?.additionalDashboards || [], products, globalFilters)];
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
      return
    }
    const weekStart = getWeekStartDay(params, metadata?.weekStartDays);
    setWeekStart(weekStart);
  }, [
    searchParams,
    views,
    hierarchy,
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

  useEffect(() => {
    const sidebarExpansion = getItemFromLocalStorage(SIDEBAR_EXPANSION_LS_KEY) || "false";
    toggleSidebarExpanded(sidebarExpansion === "true");
  }, []);

  const isNavbarFilterVisible = useMemo(() => {
    if (!metadata || !hierarchy) return false;
    if (location.pathname === SCHEDULES_ROUTE) return false;
    if (!!hierarchy) return true;
    return false;
  }, [hierarchy, location, metadata]);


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
          views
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

  const isConvAIFeedbackRoute = location.pathname === CONVERSATIONAL_AI_FEEDBACK_ROUTE;
  const isMediaPlannerRoute = location.pathname.includes(MEDIA_PLANNER_ROUTE_IDENTIFIER);

  const convAiRedirectParams = {
    conversationId: searchParams.get("conversationId"),
    messageId: searchParams.get("messageId")
  }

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
      {
        !isRoadmapRoute && (
          <Sidebar
            expanded={isSidebarExpanded}
            onSidebarResize={() => {
              toggleSidebarExpanded((sb) => {
                setItemInLocalStorage(SIDEBAR_EXPANSION_LS_KEY, !sb);
                return !sb;
              });
            }}
          />
        )
      }
      <Body
        isSidebarExpanded={isSidebarExpanded}
        doesHaveFilters={
          !!(
            location?.pathname === PROGRAMMATIC_ROUTE ||
            location?.pathname.startsWith(MARKET_INSIGHTS_ROUTE)
          )
        }
        isRoadmapRoute={!!isRoadmapRoute}
      >
        <Routes />
        {
          (isProductsLoading || isUserMetadataLoading) &&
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
      </Body>
    </PagesContainer>
  );
}
export default Pages;