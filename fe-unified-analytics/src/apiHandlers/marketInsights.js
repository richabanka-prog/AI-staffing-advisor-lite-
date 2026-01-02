import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getCategories = (payload) => {
  return unifiedServiceClient.post("/market-insight/categories", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getMarketInsightsLocations = (payload) => {
  return unifiedServiceClient.post("/market-insight/locations", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};
