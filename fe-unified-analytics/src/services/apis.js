import {
  userClient,
  unifiedAnalyticsClient,
  campaignManagementClient,
  fnaDashboardClient,
} from "../helpers/axiosClient";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload);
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
