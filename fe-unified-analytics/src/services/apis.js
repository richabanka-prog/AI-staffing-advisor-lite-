import {
  userClient,
  unifiedAnalyticsClient,
  campaignManagementClient,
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
