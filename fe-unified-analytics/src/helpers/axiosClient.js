import axios from "axios";

import { logoutAndInvalidate } from "./authHelper";

const REFRESH_TOKEN = "refreshToken";
const ACCESS_TOKEN = "accessToken";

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
