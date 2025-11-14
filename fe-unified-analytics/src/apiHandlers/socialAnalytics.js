import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getSocialAnalyticsCampaigns = (clientId) => {
  return unifiedServiceClient.get(`/social-analytics/clients/${clientId}/campaign-mapping`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getSocialAnalyticsSuggestions = ({
  accountId,
  subaccountId,
  clientId
}) => {
  return unifiedServiceClient.get(`/social-analytics/accounts/${accountId}/sub-accounts/${subaccountId}/clients/${clientId}/segment-suggestions`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};
