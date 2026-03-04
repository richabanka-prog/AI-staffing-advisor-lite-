import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getCareerSiteUTMSources = (payload) => {
  return unifiedServiceClient.post("/career-site/utm-sources", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getCareerSiteUTMCampaigns = (payload) => {
  return unifiedServiceClient.post("/career-site/utm-campaigns", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};
