import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getCompetitorsLocations = (payload) => {
  return unifiedServiceClient.post("/competitor-insight/category-locations", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getCompetitors = (payload) => {
  return unifiedServiceClient.post("/competitor-insight/client-config", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getLastUpdatedAt = (payload) => {
  return unifiedServiceClient.post("/competitor-insight/updated-date", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};
