import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getFilters = (params) => {
  return unifiedServiceClient.get("/users/filters", {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};

export const createFilter = (payload) => {
  return unifiedServiceClient.post("/users/filters", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    }
  });
};

export const editFilter = ({ filterId, payload }) => {
  return unifiedServiceClient.put(`/users/filter/${filterId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const deleteFilter = ({ filterId, params }) => {
  return unifiedServiceClient.delete(`/users/filter/${filterId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    params,
  });
};
