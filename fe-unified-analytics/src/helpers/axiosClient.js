import axios from "axios";

import { logoutAndInvalidate } from "./authHelper";

const REFRESH_TOKEN = "refreshToken";
const ACCESS_TOKEN = "accessToken";
export const LOOKER_ACCESS_TOKEN = "lookerAccessToken"

let LOOKER_URL = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "https://looker.analytics.joveo.com";
LOOKER_URL = LOOKER_URL.startsWith("https") ? LOOKER_URL : `https://${LOOKER_URL}`

export const userClient = axios.create({
  baseURL: "/user/v1",
  headers: {
    refreshToken: localStorage.getItem(REFRESH_TOKEN),
  },
});

export const unifiedAnalyticsClient = axios.create({
  baseURL: "/unified-analytics/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const campaignManagementClient = axios.create({
  baseURL: "/campaign-management/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const fnaDashboardClient = axios.create({
  baseURL: "/fna-dashboard/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const lookerApiClient = axios.create({
  baseURL: `${LOOKER_URL}/api/4.0`,
  headers: {
    Authorization: `${localStorage.getItem(LOOKER_ACCESS_TOKEN)}`
  }
})

userClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      logoutAndInvalidate();
    }
    return Promise.reject(error);
  }
);

unifiedAnalyticsClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      window.location.href = window.location.origin + "/error";
    }
    return Promise.reject(error);
  }
);

campaignManagementClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      window.location.href = window.location.origin + "/error";
    }
    return Promise.reject(error);
  }
);

fnaDashboardClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      window.location.href = window.location.origin + "/error";
    }
    return Promise.reject(error);
  }
);

lookerApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      window.location.href = window.location.origin + "/error";
    }
    return Promise.reject(error);
  }
)
