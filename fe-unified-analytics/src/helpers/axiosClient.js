import axios from "axios";

import {
  cleanupAllCookies,
  logoutAndInvalidate,
  logoutAndValidate,
  logoutFromUAApp,
  refreshAndRefetchAccessToken,
} from "./authHelpers";
import { getItemFromLocalStorage } from "./localStorageHelpers";
import {
  LOCAL_STORAGE_KEYS,
} from "../constants/AppConstants";
import { LOOKER_URL as LOOKER_URL_ENV } from "../constants/Environment";

let LOOKER_URL = LOOKER_URL_ENV || "https://looker.analytics.joveo.com";
LOOKER_URL = LOOKER_URL.startsWith("https")
  ? LOOKER_URL
  : `https://${LOOKER_URL}`;

export const userClient = axios.create({
  baseURL: "/user/v1",
  headers: {
    refreshToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN),
  },
});

export const unifiedServiceClient = axios.create({
  baseURL: "/unified-service/v1",
  headers: {
    accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  },
});

export const unifiedAnalyticsClient = axios.create({
  baseURL: "/unified-analytics/v1",
  headers: {
    accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  },
});

export const campaignManagementClient = axios.create({
  baseURL: "/campaign-management/v1",
  headers: {
    accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  },
});

export const fnaDashboardClient = axios.create({
  baseURL: "/fna-dashboard/v1",
  headers: {
    accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  },
});

export const jobsClient = axios.create({
  baseURL: `/jobs-api/api/v1`,
  headers: {
    AccessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  },
});

export const publisherManagementClient = axios.create({
  baseURL: "/publisher-management/v1",
  headers: {
    accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  },
});

export const jobLocationServiceClient = axios.create({
  baseURL: "/job-scoring-service/v1",
  headers: {
    accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  },
});

export const jobFeedMappingClient = axios.create({
  baseURL: "https://api.staging.joveo.com/",
});

export const mediaPlannerClient = axios.create({
  baseURL: "/smp/api/v1",
});

export const dsLocationClient = axios.create({
  baseURL: "/get_countries_code",
});

userClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status) {
      logoutAndValidate();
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
      cleanupAllCookies();
      logoutFromUAApp();
    }
    return Promise.reject(error);
  }
);

unifiedServiceClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
    }
    if (error.response && error.response.status === 413) {
      cleanupAllCookies();
      logoutFromUAApp();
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
      cleanupAllCookies();
      logoutFromUAApp();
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
      cleanupAllCookies();
      logoutFromUAApp();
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
      cleanupAllCookies();
      logoutFromUAApp();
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
      cleanupAllCookies();
      logoutFromUAApp();
    }
    return Promise.reject(error);
  }
);
