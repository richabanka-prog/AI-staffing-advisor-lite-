import { unifiedServiceClient, campaignManagementClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getReportsData = ({ payload, apiIdentifier, params }) => {
  return unifiedServiceClient.post(`/reports/${apiIdentifier}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};

export const getUTMTags = ({ clientId, params }) => {
  return campaignManagementClient.get(`/client/${clientId}/config`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};

export const getCIFFields = (clientId) => {
  return unifiedServiceClient.get(`/programmatic/clients/${clientId}/cifs`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const downloadReport = ({ payload, apiIdentifier, params }) => {
  return unifiedServiceClient.post(`/reports/${apiIdentifier}/downloads`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    responseType: "blob",
    params,
  });
};
