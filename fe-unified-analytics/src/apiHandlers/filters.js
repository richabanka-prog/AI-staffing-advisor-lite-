import { unifiedAnalyticsClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getFilters = (params) => {
  return unifiedAnalyticsClient.get("/filters", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const createFilter = (payload) => {
  return unifiedAnalyticsClient.post("/filters", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    }
  });
};

export const editFilter = ({ filterId, payload }) => {
  return unifiedAnalyticsClient.put(`/filter/${filterId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteFilter = ({ filterId, params }) => {
  return unifiedAnalyticsClient.delete(`/filter/${filterId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};
