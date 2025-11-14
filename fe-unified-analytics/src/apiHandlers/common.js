import {
  unifiedServiceClient,
  userClient
} from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY, REFRESH_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: getItemFromLocalStorage(REFRESH_TOKEN_LS_KEY),
    },
  });
};

export const getProducts = () => {
  return unifiedServiceClient.get("/products", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getUserMetadata = () => {
  return unifiedServiceClient.get("/user/metadata", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getHierarchyData = (productId) => {
  const url = `/${productId}/hierarchy`
  return unifiedServiceClient.get(url, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
}


export const getLookerEmbedURL = (productId, params) => {
  return unifiedServiceClient.get(`/${productId}/sso/embed-url`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
      embedDomain: window.location.origin,
    },
    params: { ...params },
  });
};

export const getWidgetData = ({ productId, payload, apiIdentifier, params, suffix }) => {
  return unifiedServiceClient.post(`/${productId}/widgets/${apiIdentifier}${suffix ? `/${suffix}` : ""}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    params
  });
};

export const downloadWidget = ({ payload, apiIdentifier, params, productId }) => {
  return unifiedServiceClient.post(`/${productId}/widgets/${apiIdentifier}/reports`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
    responseType: "blob",
    params
  });
};