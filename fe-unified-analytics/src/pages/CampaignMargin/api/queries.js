import { ACCESS_TOKEN_LS_KEY } from "../../../constants/AppConstants";
import { unifiedServiceClient } from "../../../helpers/axiosClient";

export const fetchCampaigns = (clientId) => {
   return unifiedServiceClient.get(`social/clients/${clientId}/campaigns`, { 
      headers: {
         accessToken: localStorage.getItem(ACCESS_TOKEN_LS_KEY),
      },
   });
};

export const updateCampaignsMargin = (payload) => {
   const { campaigns, margin, effective_date } = payload;
   return unifiedServiceClient.post("social/campaigns/update-margin", {
      "campaigns" : campaigns,
      "margin" : margin,
      "effectiveDate" : effective_date,
   }, {
      headers: {
         accessToken: localStorage.getItem(ACCESS_TOKEN_LS_KEY),
      },
   });
};

export const addCampaign = (payload, clientId) => {
   const { campaign, margin, effective_date } = payload;
   return unifiedServiceClient.post(`social/clients/${clientId}/campaigns`, {
      "campaign" : campaign,
      "margin" : margin,
      "effectiveDate" : effective_date,
   }, {
      headers: {
         accessToken: localStorage.getItem(ACCESS_TOKEN_LS_KEY),
      },
   });
};