import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getReportsData = ({ payload, apiIdentifier, params }) => {
  return unifiedServiceClient.post(`/reports/${apiIdentifier}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const getUTMTags = ({ clientId, params }) => {
  return campaignManagementClient.get(`/client/${clientId}/config`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getCIFFields = (clientId) => {
  return unifiedServiceClient.get(`/programmatic/clients/${clientId}/cifs`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const downloadReport = ({ payload, apiIdentifier, params }) => {
  return unifiedServiceClient.post(`/reports/${apiIdentifier}/downloads`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    responseType: "blob",
    params
  });
};
