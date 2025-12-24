import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getCareerSiteUTMSources = (payload) => {
  return unifiedServiceClient.post("/career-site/utm-sources", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getCareerSiteUTMCampaigns = (payload) => {
  return unifiedServiceClient.post("/career-site/utm-campaigns", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};
