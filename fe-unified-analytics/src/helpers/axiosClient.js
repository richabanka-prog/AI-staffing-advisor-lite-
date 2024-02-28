import axios from "axios";

import {
  cleanupAllCookies,
  logoutAndInvalidate,
  logoutFromUAApp,
  refreshAndRefetchAccessToken,
  saveLookerAccessToken,
} from "./authHelper";
import { getItemFromLocalStorage } from "./commonHelper";

const REFRESH_TOKEN = "refreshToken";
const ACCESS_TOKEN = "accessToken";
export const LOOKER_ACCESS_TOKEN = "lookerAccessToken";

let LOOKER_URL = window.__RUNTIME_CONFIG__
  ? window.__RUNTIME_CONFIG__.LOOKER_URL
  : "https://looker.analytics.joveo.com";
LOOKER_URL = LOOKER_URL.startsWith("https")
  ? LOOKER_URL
  : `https://${LOOKER_URL}`;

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
});

export const jobsClient = axios.create({
  baseURL: `/jobs-api/api/v1`,
  headers: {
    AccessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const publisherManagementClient = axios.create({
  baseURL: "/publisher-management/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const jobLocationServiceClient = axios.create({
  baseURL: "/job-scoring-service/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const filtersClient = axios.create({
  baseURL: "/job-scoring-service/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

userClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status) {
      logoutAndInvalidate();
    }
    return Promise.reject(error);
  }
);

unifiedAnalyticsClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
    }
    if (error.response && error.response.status === 413) {
      cleanupAllCookies()
      logoutFromUAApp()
    }
    return Promise.reject(error);
  }
);

campaignManagementClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
    }
    if (error.response && error.response.status === 413) {
      cleanupAllCookies()
      logoutFromUAApp()
    }
    return Promise.reject(error);
  }
);

publisherManagementClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
    }
    if (error.response && error.response.status === 413) {
      cleanupAllCookies()
      logoutFromUAApp()
    }
    return Promise.reject(error);
  }
);

fnaDashboardClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
    }
    if (error.response && error.response.status === 413) {
      cleanupAllCookies()
      logoutFromUAApp()
    }
    return Promise.reject(error);
  }
);

jobsClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
    }
    if (error.response && error.response.status === 413) {
      cleanupAllCookies()
      logoutFromUAApp()
    }
    return Promise.reject(error);
  }
);

filtersClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
    }
    if (error.response && error.response.status === 413) {
      cleanupAllCookies()
      logoutFromUAApp()
    }
    return Promise.reject(error);
  }
);

lookerApiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response, config } = error;
    if (response.status === 401) {
      return axios
        .get("/unified-analytics/v1/user", {
          headers: { accessToken: localStorage.getItem("accessToken") },
        })
        .then((tokenRes) => {
          saveLookerAccessToken(tokenRes?.data?.authToken);
          config.headers["Authorization"] = tokenRes?.data?.authToken;
          return lookerApiClient(config);
        })
        .catch((e) => {
          if (e.response.status === 401) {
            refreshAndRefetchAccessToken();
          }
          return Promise.reject(error);
        });
    }
    return Promise.reject(error);
  }
);
