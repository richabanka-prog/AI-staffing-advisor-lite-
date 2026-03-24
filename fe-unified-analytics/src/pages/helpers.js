import {
  GLOBAL_FILTERS_INITIAL_VALUES,
  GLOBAL_FILTER_KEYS,
  LOCAL_STORAGE_KEYS,
  UA_PRODUCT_ID,
  PROGRAMMATIC_IDENTIFIERS,
  CAREER_SITE_IDENTIFIERS,
  CRM_IDENTIFIERS,
  OVERVIEW_IDENTIFIERS,
  JOB_SITE_IDENTIFIERS,
  SOCIAL_ANALYTICS_IDENTIFIERS,
  PREDICTIVE_ANALYTICS_IDENTIFIERS,
  CHATBOT_ANALYTICS_IDENTIFIERS,
  REPORTS_IDENTIFIERS,
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  MARKET_INSIGHTS_IDENTIFIERS,
} from "../constants/AppConstants";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";

export const processHierarchyData = (hierarchyData, products) => {
  if (!hierarchyData || !hierarchyData?.length || !products?.length) {
    return null;
  }

  const processed = {
    [PROGRAMMATIC_IDENTIFIERS.productKey]: [],
    [CAREER_SITE_IDENTIFIERS.productKey]: [],
    [CRM_IDENTIFIERS.productKey]: [],
    [OVERVIEW_IDENTIFIERS.productKey]: [],
    [JOB_SITE_IDENTIFIERS.productKey]: [],
    [SOCIAL_ANALYTICS_IDENTIFIERS.productKey]: [],
    [REPORTS_IDENTIFIERS.productKey]: [],
    [COMPETITOR_INSIGHTS_IDENTIFIERS.productKey]: [],
    [MARKET_INSIGHTS_IDENTIFIERS.productKey]: [],
  };

  const programmatic = hierarchyData.find((item) =>
    item.data.config.url.includes(PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey)
  );
  const careerSite = hierarchyData.find((item) =>
    item.data.config.url.includes(CAREER_SITE_IDENTIFIERS.apiIdentifierKey)
  );
  const crm = hierarchyData.find((item) =>
    item.data.config.url.includes(CRM_IDENTIFIERS.apiIdentifierKey)
  );
  const unifiedView = hierarchyData.find((item) =>
    item.data.config.url.includes(OVERVIEW_IDENTIFIERS.apiIdentifierKey)
  );
  const jobSite = hierarchyData.find((item) =>
    item.data.config.url.includes(JOB_SITE_IDENTIFIERS.apiIdentifierKey)
  );
  const socialAnalytics = hierarchyData.find((item) =>
    item.data.config.url.includes(SOCIAL_ANALYTICS_IDENTIFIERS.apiIdentifierKey)
  );
  const predictiveAnalytics = hierarchyData.find((item) =>
    item.data.config.url.includes(PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey)
  );
  const chatbotAnalytics = hierarchyData.find((item) =>
    item.data.config.url.includes(CHATBOT_ANALYTICS_IDENTIFIERS.apiIdentifierKey)
  );

  if (programmatic?.data?.data?.data?.length) {
    processed[PROGRAMMATIC_IDENTIFIERS.productKey] = programmatic.data.data.data;
    processed[REPORTS_IDENTIFIERS.productKey] = programmatic.data.data.data;
    processed[COMPETITOR_INSIGHTS_IDENTIFIERS.productKey] = programmatic.data.data.data;
    processed[MARKET_INSIGHTS_IDENTIFIERS.productKey] = programmatic.data.data.data;
  }

  if (careerSite?.data?.data?.data?.length) {
    processed[CAREER_SITE_IDENTIFIERS.productKey] = careerSite.data.data.data;
  }

  if (crm?.data?.data?.data?.length) {
    processed[CRM_IDENTIFIERS.productKey] = crm.data.data.data;
  }

  if (unifiedView?.data?.data?.data?.length) {
    processed[OVERVIEW_IDENTIFIERS.productKey] = unifiedView.data.data.data;
  }

  if (jobSite?.data?.data?.data?.length) {
    processed[JOB_SITE_IDENTIFIERS.productKey] = jobSite.data.data.data;
  }

  if (socialAnalytics?.data?.data?.data?.length) {
    processed[SOCIAL_ANALYTICS_IDENTIFIERS.productKey] = socialAnalytics.data.data.data;
  }

  if (predictiveAnalytics?.data?.data?.data?.length) {
    processed[PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey] = predictiveAnalytics.data.data.data;
  }

  if (chatbotAnalytics?.data?.data?.data?.length) {
    processed[CHATBOT_ANALYTICS_IDENTIFIERS.productKey] = chatbotAnalytics.data.data.data;
  }

  return processed;
};

export const buildAccessTokenPayload = () => {
  if (!!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)) return null;

  const payload = {
    email: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL),
    productId: UA_PRODUCT_ID,
  };

  const identityProvider = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.IDENTITY_PROVIDER);
  if (!!identityProvider) {
    payload["identityProvider"] = identityProvider;
  }

  return payload;
};

export const hasFilterBeenChangedOrApplied = (prev, current) => {
  return (
    (!prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] && !!current?.[GLOBAL_FILTER_KEYS.FILTER_ID]) ||
    (!!prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] &&
      !!current?.[GLOBAL_FILTER_KEYS.FILTER_ID] &&
      prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] !== current?.[GLOBAL_FILTER_KEYS.FILTER_ID])
  );
};

export const hasNavFiltersChanged = (prev, current) => {
  const prevFull = { ...GLOBAL_FILTERS_INITIAL_VALUES, ...prev };
  const currentFull = { ...GLOBAL_FILTERS_INITIAL_VALUES, ...current };
  return (
    !!currentFull?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] &&
    (prevFull?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] !== currentFull?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
      prevFull?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] !==
        currentFull?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
      prevFull?.[GLOBAL_FILTER_KEYS.CLIENT_ID] !== currentFull?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
      prevFull?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] !==
        currentFull?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
      prevFull?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] !==
        currentFull?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID])
  );
  // (prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] === current?.[GLOBAL_FILTER_KEYS.FILTER_ID]))
};

export const hasGlobalFiltersChanged = (prev, current, product) => {
  if (!product) return false;
  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
    case MARKET_INSIGHTS_IDENTIFIERS.productKey:
    case COMPETITOR_INSIGHTS_IDENTIFIERS.productKey:
    case REPORTS_IDENTIFIERS.productKey: {
      return (
        !!current?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] &&
        (prev?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] !== current?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
          prev?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] !==
            current?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
          prev?.[GLOBAL_FILTER_KEYS.CLIENT_ID] !== current?.[GLOBAL_FILTER_KEYS.CLIENT_ID] ||
          prev?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] !== current?.[GLOBAL_FILTER_KEYS.CAMPAIGN_ID] ||
          prev?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] !== current?.[GLOBAL_FILTER_KEYS.JOB_GROUP_ID] ||
          prev?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] !==
            current?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] ||
          (!!prev?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] &&
            !!current?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] &&
            prev?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] !==
              current?.[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] &&
            prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] === current?.[GLOBAL_FILTER_KEYS.FILTER_ID]))
      );
    }
    case CAREER_SITE_IDENTIFIERS.productKey:
      return (
        prev?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] !== current?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] !==
          current?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.SITE_ID] !== current?.[GLOBAL_FILTER_KEYS.SITE_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] !== current?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE]
      );
    // (prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] === current?.[GLOBAL_FILTER_KEYS.FILTER_ID]))

    case CRM_IDENTIFIERS.productKey:
      return (
        prev?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] !== current?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] !==
          current?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] !== current?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE]
      );
    // (prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] === current?.[GLOBAL_FILTER_KEYS.FILTER_ID]))

    case OVERVIEW_IDENTIFIERS.productKey:
      return (
        prev?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] !== current?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] !==
          current?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] !== current?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE]
      );
    // (prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] === current?.[GLOBAL_FILTER_KEYS.FILTER_ID]))

    case JOB_SITE_IDENTIFIERS.productKey:
      return (
        prev?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] !== current?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] !==
          current?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.SITE_ID] !== current?.[GLOBAL_FILTER_KEYS.SITE_ID] ||
        prev?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE] !== current?.[GLOBAL_FILTER_KEYS.CURRENCY_RATE]
      );
    // (prev?.[GLOBAL_FILTER_KEYS.FILTER_ID] === current?.[GLOBAL_FILTER_KEYS.FILTER_ID]))

    default:
      return false;
  }
};

export const hasFilterLevelChanged = (prev, current, product = PROGRAMMATIC_IDENTIFIERS) => {
  const globalFilters = product.globalFilters;
  const prevChangeCount = globalFilters.findIndex((item) => !prev?.[item]);
  const currentChangeCount = globalFilters.findIndex((item) => !current?.[item]);
  return prevChangeCount !== currentChangeCount;
};

export const hasFiltersChangedInSavedFilter = (filterId, filters, params) => {
  const filter = filters?.find((item) => item?.filterId === filterId);
  const filterMap = filter?.filters;
  if (!!filterMap) {
    const hasChanged = hasNavFiltersChanged(filterMap, params);
    return hasChanged;
  }
  return false;
};

export const getWeekStartDay = (filters, accounts) => {
  const accountId = filters[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
  if (!accountId) return 1;
  const account = accounts.find((acc) => acc.id === accountId);
  if (!account) return 1;
  return parseInt(account?.weekStartDay || 1);
};
