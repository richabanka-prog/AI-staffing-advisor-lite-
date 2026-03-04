import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getCRMUTMCampaigns = (payload) => {
  return unifiedServiceClient.post("/crm/campaigns", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getCRMUTMLocations = (payload) => {
  return unifiedServiceClient.post("/crm/locations", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

