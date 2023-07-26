import {
  userClient,
  unifiedAnalyticsClient,
  campaignManagementClient,
  fnaDashboardClient,
  lookerApiClient,
} from "../helpers/axiosClient";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: localStorage.getItem("refreshToken"),
    },
  });
};

export const getLookerEmbeddedURL = (params) => {
  return unifiedAnalyticsClient.get("/sso/embedded-url", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
      embedDomain: window.location.origin,
    },
    params: { ...params },
  });
};

export const getHierarchyData = () => {
  return campaignManagementClient.get("/hierarchy", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
};

export const getEntityCount = (payload, pageType) => {
  return fnaDashboardClient.post(
    `/entity-count/summary?pageType=${pageType}`,
    payload,
    {
      headers: {
        accessToken: localStorage.getItem("accessToken"),
      },
    }
  );
};

export const getReportsMetrics = (payload) => {
  return lookerApiClient.post("queries/run/json", payload);
};

export const getSuggestions = (text) => {
  return lookerApiClient.get(
    "models/ui_client_dashboard_prod/views/view_combined_event/fields/client_info.client_name/suggestions",
    { params: { term: text } }
  );
};
