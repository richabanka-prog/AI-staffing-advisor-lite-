import { userClient, unifiedAnalyticsClient } from "../helpers/axiosClient";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload);
};

export const getLookerEmbeddedURL = () => {
  return unifiedAnalyticsClient.get("/sso/embedded-url", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
      embed_domain : window.location.origin
    },params:{
    },
  });
};
