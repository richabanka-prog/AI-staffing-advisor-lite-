import { useQuery } from 'react-query';

import {
  getAccessToken,
  getLookerAccessToken,
  getLookerEmbeddedURL,
  getHierarchyData,
  getEntityCount
} from '../services/apis';
import { getItemFromLocalStorage, setItemInLocalStorage } from '../helpers/commonHelper';
import {
  ACCESS_TOKEN_LS_KEY,
  LOOKER_ACCESS_TOKEN_LS_KEY,
  MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY,
  USERNAME_LS_KEY,
  LOOKER_USER_ID_LS_KEY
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
      enabled: !!params && (!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)),
      onSuccess: (response) => {
        if (response?.data?.accessToken) {
          setItemInLocalStorage(ACCESS_TOKEN_LS_KEY, response.data.accessToken)
        }
      }
    },
  );
}

export const useFetchLookerAccessToken = () => {
  return useQuery(
    ['lookerAccessToken'],
    getLookerAccessToken,
    {
      staleTime: Infinity,
      retry: 0,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
      onSuccess: (response) => {
        if (!!response?.data) {
          if (!!response.data?.authToken) {
            setItemInLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY, response.data.authToken)
          }
          if (!!response.data?.userId) {
            setItemInLocalStorage(LOOKER_USER_ID_LS_KEY, response.data.userId)
          }
          if (!!response.data?.userName) {
            setItemInLocalStorage(USERNAME_LS_KEY, response.data.userName)
            setItemInLocalStorage(MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.USER_NAME, response.data.userName)
            // setUsername(lookerAccessToken.userName)
          }
        }

        //     const lookerAccessToken = await fetchLookerAccessToken()
        //     if (!!lookerAccessToken?.authToken) {
        //       saveLookerAccessToken(lookerAccessToken.authToken)
        //     }
        //     if (!!lookerAccessToken?.userId) {
        //       setKeyValueLocalStorage(LOOKER_USER_ID_KEY, lookerAccessToken.userId)
        //     }
        //     if (!!lookerAccessToken?.userName) {
        //       setKeyValueLocalStorage(USERNAME_LS_KEY, lookerAccessToken.userName)
        //       setKeyValueLocalStorage(MIXPANEL_ATTRIBUTES_LOCAL_STORAGE_KEY.USER_NAME, lookerAccessToken.userName)
        //       setUsername(lookerAccessToken.userName)
        //     }
        //   } else if (getItemFromLocalStorage(USERNAME_LS_KEY)) {
        //     setUsername(getItemFromLocalStorage(USERNAME_LS_KEY))
        //   }
      }
    },
  );
}

export const useFetchEmbeddedUrl = (params) => {
  return useQuery(
    ['embedUrl', { ...params }],
    () => (
      getLookerEmbeddedURL(params)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!params && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY))
    },
  );
}

export const useFetchHierarchy = () => {
  return useQuery(
    "hierarchy",
    getHierarchyData,
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  );
}

export const useFetchEntityCountSummary = ({ payload, pageType }) => {
  return useQuery(
    ['entityCountSummary', { ...payload, pageType }],
    () => (
      getEntityCount(payload, pageType)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!payload && !!pageType && (!!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY))
    },
  );
}
