import axios from "axios";

import {
  logoutAndInvalidate,
  refreshAndRefetchAccessToken,
  saveLookerAccessToken,
} from "./authHelper";
import { MOJO_API_URL } from "../constants/ApiRoutes";

const REFRESH_TOKEN = "refreshToken";
const ACCESS_TOKEN = "accessToken";
export const LOOKER_ACCESS_TOKEN = "lookerAccessToken";

let LOOKER_URL = window.__RUNTIME_CONFIG__
  ? window.__RUNTIME_CONFIG__.LOOKER_URL
  : "https://looker.analytics.joveo.com";
LOOKER_URL = LOOKER_URL.startsWith("https")
  ? LOOKER_URL
  : `https://${LOOKER_URL}`;

// const BASE_URL = window.location.host.includes(".prod") ? "http://fna-heimdall-pre-prod.prod.joveo.com:8080" : ""
const BASE_URL = "";

export const userClient = axios.create({
  baseURL: BASE_URL ? `${BASE_URL}/user/v1` : "/user/v1",
  headers: {
    refreshToken: localStorage.getItem(REFRESH_TOKEN),
  },
});

export const unifiedAnalyticsClient = axios.create({
  baseURL: BASE_URL
    ? `${BASE_URL}/unified-analytics/v1`
    : "/unified-analytics/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const campaignManagementClient = axios.create({
  baseURL: BASE_URL
    ? `${BASE_URL}/campaign-management/v1`
    : "/campaign-management/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const fnaDashboardClient = axios.create({
  baseURL: BASE_URL ? `${BASE_URL}/fna-dashboard/v1` : "/fna-dashboard/v1",
  headers: {
    accessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const lookerApiClient = axios.create({
  baseURL: `${LOOKER_URL}/api/4.0`,
});

export const mojoApiClient = axios.create({
  baseURL: `/jobs-api/api/v1`,
  headers: {
    AccessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

export const mojoPublisherApiClient = axios.create({
  baseURL: `/publisher-management/v1`,
  headers: {
    AccessToken: localStorage.getItem(ACCESS_TOKEN),
  },
});

userClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      logoutAndInvalidate();
    } else if (error.response && error.response.status) {
      window.location.href = window.location.origin + "/error";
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
    return Promise.reject(error);
  }
);

campaignManagementClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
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
    return Promise.reject(error);
  }
);

mojoApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      refreshAndRefetchAccessToken();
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
        .get(`${BASE_URL}/unified-analytics/v1/token`, {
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
