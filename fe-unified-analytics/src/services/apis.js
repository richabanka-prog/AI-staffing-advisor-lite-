import { REFRESH_TOKEN_LS_KEY, ACCESS_TOKEN_LS_KEY, LOOKER_ACCESS_TOKEN_LS_KEY, PROGRAMMATIC_IDENTIFIERS, LOOKER_FILTER_KEYS } from "../constants/AppConstants";
import {
  userClient,
  unifiedAnalyticsClient,
  campaignManagementClient,
  fnaDashboardClient,
  lookerApiClient,
  jobsClient,
  publisherManagementClient,
  jobLocationServiceClient,
  unifiedServiceClient,
} from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/commonHelper";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: getItemFromLocalStorage(REFRESH_TOKEN_LS_KEY),
    },
  });
};

export const getProductsForUser = () => {
  return unifiedServiceClient.get("/products", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getUserMetadata = () => {
  return unifiedServiceClient.get("/user/metadata", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getWidgetData = ({ productId, payload, apiIdentifier, params, suffix }) => {
  return unifiedServiceClient.post(`/${productId}/widgets/${apiIdentifier}${suffix ? `/${suffix}` : ""}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const downloadWidget = ({ payload, apiIdentifier, params, productId }) => {
  return unifiedServiceClient.post(`/${productId}/widgets/${apiIdentifier}/reports`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    responseType: "blob",
    params
  });
};

export const getReportsData = ({ payload, apiIdentifier, params }) => {
  return unifiedServiceClient.post(`/reports/${apiIdentifier}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const getSocialAnalyticsCampaigns = (clientId) => {
  return unifiedServiceClient.get(`/social-analytics/clients/${clientId}/campaign-mapping`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getSocialAnalyticsSuggestions = ({
  accountId,
  subaccountId,
  clientId
}) => {
  return unifiedServiceClient.get(`/social-analytics/accounts/${accountId}/sub-accounts/${subaccountId}/clients/${clientId}/segment-suggestions`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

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

export const getUTMTags = ({ clientId, params }) => {
  return campaignManagementClient.get(`/client/${clientId}/config`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getLookerEmbeddedURL = (productId, params) => {
  return unifiedServiceClient.get(`/${productId}/sso/embed-url`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
      embedDomain: window.location.origin,
    },
    params: { ...params },
  });
};

export const getLookerAccessToken = () => {
  return unifiedAnalyticsClient.get("/user", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getHierarchyData = (productId) => {
  const url = `/${productId}/hierarchy`
  return unifiedServiceClient.get(url, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
}

export const getEntityCount = (payload, pageType) => {
  return unifiedServiceClient.post(
    `/programmatic/entity-count/summary?pageType=${pageType}`,
    payload,
    {
      headers: {
        accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
      },
    }
  );
};

export const getQueryDetails = (queryId) => {
  return lookerApiClient.get(`queries/${queryId}`, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getLookerData = (payload, params) => {
  return lookerApiClient.post("queries/run/json", payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const downloadReport = ({ payload, apiIdentifier, params }) => {
  return unifiedServiceClient.post(`/reports/${apiIdentifier}/downloads`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    responseType: "blob",
    params
  });
};

export const getReportsDownloadUsingRunInlineQuery = (payload, format, params) => {
  return lookerApiClient.post(`queries/run/${format}`, payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
    responseType: "blob",
    params,
  });
};

export const getSuggestions = (model, field, params) => {
  return lookerApiClient.get(
    `models/${model}/views/view_combined_event/fields/${field}/suggestions`,
    {
      params,
      headers: {
        Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
      },
    }
  );
};

export const getReportsQuery = (payload) => {
  return lookerApiClient.post("queries", payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getCIFFields = (clientId) => {
  return unifiedServiceClient.get(`/programmatic/clients/${clientId}/cifs`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getJobNameSuggestions = (params) => {
  return unifiedServiceClient.get("/programmatic/jobs/job-type-ahead", {
    headers: {
      AccessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getPublisherSuggestions = (params) => {
  return unifiedServiceClient.get("/programmatic/publishers/typeahead", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getJobScore = (clientId, jobId) => {
  return jobLocationServiceClient.get(`/client/${clientId}/job/${jobId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getFilters = (params) => {
  return unifiedAnalyticsClient.get("/filters", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const createFilter = (payload) => {
  return unifiedAnalyticsClient.post("/filters", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    }
  });
};

export const editFilter = ({ filterId, payload }) => {
  return unifiedAnalyticsClient.put(`/filter/${filterId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteFilter = ({ filterId, params }) => {
  return unifiedAnalyticsClient.delete(`/filter/${filterId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getScheduledReports = () => {
  return unifiedServiceClient.get("scheduled-plans", {
    headers: {
      Authorization: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const scheduleReport = ({ payload, productId, once = false }) => {
  const url = `${productId}/scheduled-plans${!!once ? "/run-once" : ""}`
  return unifiedServiceClient.post(url, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const editScheduledReport = ({ scheduleId, payload }) => {
  return unifiedServiceClient.patch(`scheduled-plans/${scheduleId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteScheduledReport = (scheduleId) => {
  return unifiedServiceClient.delete(`scheduled-plans/${scheduleId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
}


export const scheduleReportForReports = ({ reportId, payload, once = false }) => {
  const url = `scheduled-plans/reports/${reportId}${!!once ? "/run-once" : ""}`
  return unifiedServiceClient.post(url, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const editScheduledReportForReports = ({ scheduleId, payload }) => {
  return unifiedServiceClient.patch(`/scheduled-plans/${scheduleId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteScheduledReportForReports = (scheduleId) => {
  return unifiedServiceClient.delete(`/scheduled-plans/${scheduleId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
}

export const getLookerQueryMap = () => {
  return unifiedServiceClient.get("/looker/queries", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const createLookerQueryMap = (payload) => {
  return unifiedServiceClient.post("/looker/queries", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    }
  });
};

export const deleteLookerQueryMap = (queryId) => {
  return unifiedServiceClient.delete(`/looker/queries/${queryId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

// Roadmap APIs
export const getRoadmapFeatures = (status, page = 0, size = 10) => {
  return unifiedServiceClient.get("/roadmap/features", {
    params: {
      status,
      page,
      size,
    },
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const voteRoadmapFeature = (payload) => {
  const { featureId, isLike } = payload;
  return unifiedServiceClient.post(`/roadmap/features/${featureId}/${isLike ? "like" : "dislike"}`, {}, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getRoadmapFeature = (featureId) => {
  return unifiedServiceClient.get(`/roadmap/${featureId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

// Insights APIs

export const getInsights = (params) => {
  return unifiedServiceClient.get("/insights", {
    params,
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const postFeedback = (payload) => {
  return unifiedServiceClient.post("/feedback", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};
