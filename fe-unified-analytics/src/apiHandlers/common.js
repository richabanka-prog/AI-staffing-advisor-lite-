import { unifiedServiceClient, userClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN),
    },
  });
};

export const getUserDetails = () => {
  return unifiedServiceClient.get("/users/info", {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getProducts = () => {
  return unifiedServiceClient.get("/products", {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getUserMetadata = () => {
  return unifiedServiceClient.get("/users/metadata/V2", {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getDashboards = () => {
  return unifiedServiceClient.get("/users/dashboards", {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getHierarchyData = (productId) => {
  const url = `/${productId}/hierarchy`;
  return unifiedServiceClient.get(url, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const getLookerEmbedURL = (productId, params) => {
  return unifiedServiceClient.get(`/${productId}/sso/embed-url`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      embedDomain: window.location.origin,
    },
    params: { ...params },
  });
};

export const getWidgetsForDashboard = ({ productId, dashboardId }) => {
  return unifiedServiceClient.get(
    `/users/products/${productId}/dashboards/${dashboardId}/widgets`,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};

export const getWidgetData = ({ productId, payload, apiIdentifier, params, suffix }) => {
  return unifiedServiceClient.post(
    `/${productId}/widgets/${apiIdentifier}${suffix ? `/${suffix}` : ""}`,
    payload,
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
      params,
    }
  );
};

export const downloadWidget = ({ payload, apiIdentifier, params, productId }) => {
  return unifiedServiceClient.post(`/${productId}/widgets/${apiIdentifier}/reports`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
    responseType: "blob",
    params,
  });
};
