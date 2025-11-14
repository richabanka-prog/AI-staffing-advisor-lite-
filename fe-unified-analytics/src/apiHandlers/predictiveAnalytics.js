import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY, LOOKER_FILTER_KEYS } from "../constants/AppConstants";

export const getPredictiveAnalyticsInsightsAndRecommendations = (payload, params) => {
  return unifiedServiceClient.post(`/predictive-analytics/insights-and-recommendations`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const getPredictiveAnalyticsSuggestions = (payload, params) => {
  return unifiedServiceClient.post(`/predictive-analytics/suggestions/v2`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const getPredictiveAnalyticsClientSettings = (params) => {
  return unifiedServiceClient.get(`/predictive-analytics/clients/${params?.[LOOKER_FILTER_KEYS.CLIENT_ID]}/settings`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const updatePredictiveAnalyticsSettings = ({ payload, params }) => {
  return unifiedServiceClient.post(`/predictive-analytics/clients/${params?.[LOOKER_FILTER_KEYS.CLIENT_ID]}/settings`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const getPredictiveAnalyticsDateRange = (payload, params) => {
  return unifiedServiceClient.post(`/predictive-analytics/date-range`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const downloadPredictiveAnalyticsTableReport = (payload, widgetId, format) => {
  return unifiedServiceClient.post(`/predictive-analytics/widgets/${widgetId}/reports?format=${format}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    responseType: "blob",
  });
};