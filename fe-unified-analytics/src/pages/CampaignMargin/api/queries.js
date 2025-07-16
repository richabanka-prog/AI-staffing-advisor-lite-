import { ACCESS_TOKEN_LS_KEY } from "../../../constants/AppConstants";
import { unifiedServiceClient } from "../../../helpers/axiosClient";

export const fetchCampaigns = () => {
   return unifiedServiceClient.get("social/campaigns", { 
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

export const addCampaign = (payload) => {
   const { campaign, margin, effective_date } = payload;
   return unifiedServiceClient.post("social/campaigns", {
      "campaign" : campaign,
      "margin" : margin,
      "effectiveDate" : effective_date,
   }, {
      headers: {
         accessToken: localStorage.getItem(ACCESS_TOKEN_LS_KEY),
      },
   });
};