import { LOCAL_STORAGE_KEYS } from "../../../constants/AppConstants";
import { unifiedServiceClient } from "../../../helpers/axiosClient";
import { getItemFromLocalStorage } from "../../../helpers/localStorageHelpers";

export const fetchCampaigns = (clientId) => {
  return unifiedServiceClient.get(`social/clients/${clientId}/campaigns`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const updateCampaignsMargin = (payload) => {
  const { campaigns, margin, effective_date } = payload;
  return unifiedServiceClient.post(
    "social/campaigns/update-margin",
    {
      campaigns: campaigns,
      margin: margin,
      effectiveDate: effective_date,
    },
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};

export const addCampaign = (payload, clientId) => {
  const { campaign, margin, effective_date } = payload;
  return unifiedServiceClient.post(
    `social/clients/${clientId}/campaigns`,
    {
      campaign: campaign,
      margin: margin,
      effectiveDate: effective_date,
    },
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};
