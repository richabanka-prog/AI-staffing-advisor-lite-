import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS, GLOBAL_FILTER_KEYS } from "../constants/AppConstants";

export const getPredictiveAnalyticsInsightsAndRecommendations = (payload, params) => {
  return unifiedServiceClient.post(`/predictive-analytics/insights-and-recommendations`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};

export const getPredictiveAnalyticsSuggestions = (payload, params) => {
  return unifiedServiceClient.post(`/predictive-analytics/suggestions/v2`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};

export const getPredictiveAnalyticsClientSettings = (params) => {
  return unifiedServiceClient.get(
    `/predictive-analytics/clients/${params?.[GLOBAL_FILTER_KEYS.CLIENT_ID]}/settings`,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
      params,
    }
  );
};

export const updatePredictiveAnalyticsSettings = ({ payload, params }) => {
  return unifiedServiceClient.post(
    `/predictive-analytics/clients/${params?.[GLOBAL_FILTER_KEYS.CLIENT_ID]}/settings`,
    payload,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
      params,
    }
  );
};

export const getPredictiveAnalyticsDateRange = (payload, params) => {
  return unifiedServiceClient.post(`/predictive-analytics/date-range`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};

export const downloadPredictiveAnalyticsTableReport = (
  payload,
  widgetId,
  format,
  productId = "predictive-analytics"
) => {
  return unifiedServiceClient.post(
    `/${productId}/reports/${widgetId}/downloads?format=${format}`,
    payload,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
      responseType: "blob",
    }
  );
};

export const getPredictiveAnalyticsSuggestionsV2 = (payload, params) => {
  return unifiedServiceClient.post(`predictive-analytics/widgets/${params?.widgetId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};

// Workforce Planning / Scenario Planning "what-if" recommendation. Drives both the
// default funnel (target_drop: 0) and the post-Apply prediction (target_drop > 0).
export const getWorkforcePlanningRecommendation = (payload, params) => {
  return unifiedServiceClient.post(
    `/predictive-analytics/workforce-planning/recommendations`,
    payload,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
      params,
    }
  );
};
