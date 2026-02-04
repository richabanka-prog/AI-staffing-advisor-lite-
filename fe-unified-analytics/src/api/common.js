import { useQuery, useQueries } from 'react-query';

import {
  getAccessToken,
  getLookerEmbedURL,
  getHierarchyData,
  getProducts,
  getUserMetadata,
  getWidgetData,
  getUserDetails,
  getDashboards,
  getWidgetsForDashboard
} from '../apiHandlers/common';
import { getItemFromLocalStorage, setItemInLocalStorage } from '../helpers/localStorageHelpers';
import {
  LOCAL_STORAGE_KEYS,
  GLOBAL_FILTER_KEYS
} from '../constants/AppConstants';

export const useFetchAccessToken = (params) => {
  return useQuery(
    ['accessToken', { ...params }],
    () => (
      getAccessToken(params)
    ),
    {
      staleTime: Infinity,
      retry: 0,
      enabled: !!params && (!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)),
      onSuccess: (response) => {
        if (response?.data?.accessToken) {
          setItemInLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN, response.data.accessToken)
        }
      }
    },
  );
}

export const useFetchUserDetails = () => {
  return useQuery(
    ["user-details"],
    getUserDetails,
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  );
}


export const useFetchProducts = () => {
  return useQuery(
    ["products"],
    getProducts,
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  );
}

export const useFetchUserMetadata = () => {
  return useQuery(
    ['userMetadata'],
    getUserMetadata,
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  );
}

export const useFetchDashboards = () => {
  return useQuery(
    ['dashboards'],
    getDashboards,
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  );
}

export const useFetchHierarchies = (products = []) => {
  const productsWithHierarchy = products.filter(product => product?.fetchHierarchy ?? true)
  const enabled = !!products?.length && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  const apis = productsWithHierarchy.map(product => ({
    queryKey: ["hierarchy", product?.productKey],
    queryFn: () => getHierarchyData(product?.apiIdentifierKey),
    staleTime: Infinity,
    retry: 1,
    enabled
  }))

  return useQueries(apis)
}

export const useFetchEmbeddedUrl = (productId, params, enabled = false) => {
  return useQuery(
    ['embedUrl', { productId, dashboardId: params?.[GLOBAL_FILTER_KEYS.DASHBOARD_ID] || "" }],
    () => (
      getLookerEmbedURL(productId, params)
    ),
    {
      staleTime: 0,
      cacheTime: 0,
      retry: 1,
      enabled: !!productId && !!params?.[GLOBAL_FILTER_KEYS.DASHBOARD_ID] && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  );
}

export const useFetchWidgetsForDashboard = ({ productId, dashboardId }) => {
  return useQuery(
    ['widgets', { productId, dashboardId }],
    () => getWidgetsForDashboard({ productId, dashboardId }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!productId && !!dashboardId && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    },
  );
}


export const useFetchWidgetsData = (apis) => {
  return useQueries(apis.map(api => ({
    queryKey: api.queryKey,
    queryFn: () => getWidgetData({
      productId: api.productId,
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      }
    }),
    staleTime: Infinity,
    retry: 1,
    enabled: !!api?.queryKey && !!api.payload && !!api.apiIdentifier && !!api.enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
  })))
}

export const useFetchWidgetData = (api) => {
  return useQuery(
    api.queryKey,
    () => getWidgetData({
      productId: api.productId,
      payload: api.payload,
      apiIdentifier: api.apiIdentifier,
      params: {
        format: "json"
      },
      suffix: api.suffix
    }),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!api?.queryKey && !!api.payload && !!api.apiIdentifier && !!api.enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
    }
  )
}
