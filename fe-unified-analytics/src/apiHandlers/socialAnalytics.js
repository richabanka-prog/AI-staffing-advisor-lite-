import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getSocialAnalyticsCampaigns = (clientId) => {
  return unifiedServiceClient.get(`/social-analytics/clients/${clientId}/campaign-mapping`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getSocialAnalyticsSuggestions = ({ accountId, subaccountId, clientId }) => {
  return unifiedServiceClient.get(
    `/social-analytics/accounts/${accountId}/sub-accounts/${subaccountId}/clients/${clientId}/segment-suggestions`,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};
