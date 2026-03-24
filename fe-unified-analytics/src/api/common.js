import { useQuery, useQueries } from "@tanstack/react-query";

import {
  getAccessToken,
  getLookerEmbedURL,
  getHierarchyData,
  getProducts,
  getUserMetadata,
  getWidgetData,
  getUserDetails,
  getDashboards,
  getWidgetsForDashboard,
} from "../apiHandlers/common";
import { getItemFromLocalStorage, setItemInLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const useFetchAccessToken = (params) => {
  return useQuery({
    queryKey: ["accessToken", { ...params }],
    queryFn: () => getAccessToken(params),
    staleTime: Infinity,
    retry: 0,
    enabled: !!params && !getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchUserDetails = () => {
  return useQuery({
    queryKey: ["user-details"],
    queryFn: () => getUserDetails(),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchProducts = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: () => getProducts(),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchUserMetadata = () => {
  return useQuery({
    queryKey: ["user-metadata"],
    queryFn: () => getUserMetadata(),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchDashboards = () => {
  return useQuery({
    queryKey: ["dashboards"],
    queryFn: () => getDashboards(),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchHierarchies = (products = []) => {
  const productsWithHierarchy = products.filter((product) => product?.fetchHierarchy ?? true);
  const enabled = !!products?.length && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);
  const queries = productsWithHierarchy.map((product) => ({
    queryKey: ["hierarchy", product?.productKey],
    queryFn: () => getHierarchyData(product?.apiIdentifierKey),
    staleTime: Infinity,
    retry: 1,
    enabled,
  }));

  return useQueries({ queries });
};

export const useFetchEmbeddedUrl = (productId, params, enabled = false) => {
  return useQuery({
    queryKey: ["embedUrl", { productId, dashboardId: params?.dashboardId || "" }],
    queryFn: () => getLookerEmbedURL(productId, params),
    staleTime: 0,
    cacheTime: 0,
    retry: 1,
    enabled:
      !!productId &&
      !!params?.dashboardId &&
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchWidgetsForDashboard = ({ productId, dashboardId }) => {
  return useQuery({
    queryKey: ["widgets", { productId, dashboardId }],
    queryFn: () => getWidgetsForDashboard({ productId, dashboardId }),
    staleTime: Infinity,
    retry: 1,
    enabled:
      !!productId && !!dashboardId && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useFetchWidgetsData = (apis) => {
  const queries = apis.map((api) => ({
    queryKey: api.queryKey,
    queryFn: () =>
      getWidgetData({
        productId: api.productId,
        payload: api.payload,
        apiIdentifier: api.apiIdentifier,
        params: {
          format: "json",
        },
      }),
    staleTime: Infinity,
    retry: 1,
    enabled:
      !!api?.queryKey &&
      !!api.payload &&
      !!api.apiIdentifier &&
      !!api.enabled &&
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  }));
  return useQueries({ queries });
};

export const useFetchWidgetData = (api) => {
  return useQuery({
    queryKey: api.queryKey,
    queryFn: () =>
      getWidgetData({
        productId: api.productId,
        payload: api.payload,
        apiIdentifier: api.apiIdentifier,
        params: {
          format: "json",
        },
        suffix: api.suffix,
      }),
    staleTime: Infinity,
    retry: 1,
    enabled:
      !!api?.queryKey &&
      !!api.payload &&
      !!api.apiIdentifier &&
      !!api.enabled &&
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};
