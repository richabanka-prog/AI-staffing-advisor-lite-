import axios from "axios";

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
