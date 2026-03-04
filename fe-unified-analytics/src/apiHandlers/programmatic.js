import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getEntityCount = (payload, pageType) => {
  return unifiedServiceClient.post(
    `/programmatic/entity-count/summary?pageType=${pageType}`,
    payload,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};

export const getCIFFields = (clientId) => {
  return unifiedServiceClient.get(`/programmatic/clients/${clientId}/cifs`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};
