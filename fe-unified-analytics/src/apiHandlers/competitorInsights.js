import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getCompetitorsLocations = (payload) => {
  return unifiedServiceClient.post("/competitor-insight/category-locations", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getCompetitors = (payload) => {
  return unifiedServiceClient.post("/competitor-insight/client-config", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getLastUpdatedAt = (payload) => {
  return unifiedServiceClient.post("/competitor-insight/updated-date", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};
