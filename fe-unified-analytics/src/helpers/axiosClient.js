import axios from "axios";

import {
  cleanupAllCookies,
  logoutAndValidate,
  logoutFromUAApp,
  refreshAndRefetchAccessToken,
} from "./authHelpers";
import { getItemFromLocalStorage } from "./localStorageHelpers";
import {
  LOCAL_STORAGE_KEYS,
} from "../constants/AppConstants";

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

[
  unifiedAnalyticsClient,
  unifiedServiceClient,
  campaignManagementClient,
  jobLocationServiceClient,
].map(client => {
  client.interceptors.response.use(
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
})
