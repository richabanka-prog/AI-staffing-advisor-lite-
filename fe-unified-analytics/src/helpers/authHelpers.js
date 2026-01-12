import {
  LOCAL_STORAGE_KEYS,
  UA_PRODUCT_ID
} from "../constants/AppConstants";
import { ACCOUNTS_APP_URL } from "../constants/Environment";
import Mixpanel from "../services/MixPanel";
import { getAccessToken } from "../apiHandlers/common";
import { getItemFromLocalStorage, removeItemFromLocalStorage, setItemInLocalStorage } from "./localStorageHelpers";

export const fetchAndSaveAccessToken = async () => {
  if (getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)) {
    return getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);
  }

  const payload = {
    email: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL),
    productId: UA_PRODUCT_ID,
  };

  const identityProvider = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.IDENTITY_PROVIDER);
  if (
    identityProvider
    && identityProvider !== 'undefined'
    && identityProvider !== 'null') {
    payload['identityProvider'] = identityProvider
  }

  const apiResponse = await getAccessToken(payload);
  const accessToken = apiResponse?.data?.accessToken;
  setItemInLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN, accessToken);
  return accessToken;
};

export const handleFetchAndSaveAccessToken = async () => {
  if (!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)) {
    await fetchAndSaveAccessToken();
  }
};

export const getAccountAppUrl = () => {
  if (window.location.origin.includes("localhost")) {
    return "http://localhost:4300";
  }

  return ACCOUNTS_APP_URL || window.location.origin.replace("analytics", "accounts");
};

const cleanUpUACookies = () => {
  // if (window["safari"] !== undefined) {
  document.cookie = `refreshToken=; expires=${new Date(
    0
  ).toUTCString()};  domain=joveo.com`;
  document.cookie = `email=; expires=${new Date(
    0
  ).toUTCString()};  domain=joveo.com`;
  document.cookie = `identityProvider=; expires=${new Date(
    0
  ).toUTCString()};  domain=joveo.com`;
  // }
};

export const cleanupAllCookies = () => {
  const cookies = document.cookie.split(";");
  console.log("cookies before cleanup", cookies)
  cookies.forEach(cookie => {
    const eqPos = cookie.indexOf("=");
    const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  })
  console.log("cookies after cleanup", document.cookie)
}

const getCookie = (cname) => {
  const name = cname + "=";
  const decodedCookie = decodeURIComponent(document.cookie);
  const ca = decodedCookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === " ") {
      c = c.substring(1);
    }
    if (c.indexOf(name) === 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
};

export const redirectToAccountApp = () => {
  const redirectURL = `${window.location.href}`;

  const encodedRedirectURL = encodeURIComponent(redirectURL);
  const url = `${getAccountAppUrl()}/validate?redirect=${encodedRedirectURL}&productId=${UA_PRODUCT_ID}`;

  window.location.href = url;
};

export const cleanUp = () => {
  cleanUpUACookies();
  removeItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN);
  removeItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL);
  removeItemFromLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN);
  removeItemFromLocalStorage(LOCAL_STORAGE_KEYS.IDENTITY_PROVIDER);
};

export const logoutFromUAApp = () => {
  cleanUp();
  redirectToAccountApp();
};

export const logoutAndInvalidate = () => {
  cleanUp();
  const url = `${getAccountAppUrl()}/validate?redirect=${encodeURIComponent(window.location.href)
    }&productId=${UA_PRODUCT_ID}&invalidate=true`;
  window.location.href = url;
};

export const logoutAndValidate = () => {
  cleanUp();
  const url = `${getAccountAppUrl()}/validate?redirect=${encodeURIComponent(window.location.href)
    }&productId=${UA_PRODUCT_ID}&logoutAndValidate=true`;
  window.location.href = url;
};

export const refreshAndRefetchAccessToken = () => {
  removeItemFromLocalStorage("accessToken");
  window.location.reload();
};

export const logout = () => {
  cleanUp();
  const url = getAccountAppUrl();
  window.location.href = url;
};

export const setLocalStorageFromCookies = () => {
  const refreshToken = getCookie("refreshToken")
  const email = getCookie("email")
  const identityProvider = getCookie("identityProvider")
  if (refreshToken) {
    setItemInLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
  }
  if (email) {
    setItemInLocalStorage(LOCAL_STORAGE_KEYS.EMAIL, email);
    Mixpanel.identifyUser(email);
  }
  if (identityProvider) {
    setItemInLocalStorage(LOCAL_STORAGE_KEYS.IDENTITY_PROVIDER, identityProvider);
  }
  cleanUpUACookies();
};
