import { LOCAL_STORAGE_KEY, UA_PRODUCT_ID } from "../constants/AppConstants";
import Mixpanel from "../services/MixPanel";
import { LOOKER_ACCESS_TOKEN } from "./axiosClient";
import { removeItemFromLocalStorage } from "./commonHelper";

const getAccountAppUrl = () => {
  if (window.location.origin.includes("localhost")) {
    return "http://localhost:4300";
  }

  let runtimeConf = window.__RUNTIME_CONFIG__;
  return runtimeConf
    ? runtimeConf.ACCOUNTS_APP_URL
    : window.location.origin.replace("analytics", "accounts");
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
  const redirectURL = `${window.location.origin}`;

  const url = `${getAccountAppUrl()}/validate?redirect=${redirectURL}&productId=${UA_PRODUCT_ID}`;
  window.location.href = url;
};

export const cleanUp = () => {
  cleanUpUACookies();
  removeItemFromLocalStorage("accessToken");
  removeItemFromLocalStorage("email");
  removeItemFromLocalStorage("refreshToken");
  removeItemFromLocalStorage(LOOKER_ACCESS_TOKEN);
  removeItemFromLocalStorage("identityProvider");
  removeItemFromLocalStorage(LOCAL_STORAGE_KEY.SHOW_MARKET_INSIGHTS);
  removeItemFromLocalStorage(LOCAL_STORAGE_KEY.MARKET_INSIGHTS_DASHBOARD_ID);
  removeItemFromLocalStorage(LOCAL_STORAGE_KEY.CRM_DASHBOARD_ID);
};

export const logoutFromUAApp = () => {
  cleanUp();
  redirectToAccountApp();
};

export const logoutAndInvalidate = () => {
  cleanUp();
  const url = `${getAccountAppUrl()}/validate?redirect=${window.location.origin
    }&productId=${UA_PRODUCT_ID}&invalidate=true`;
  window.location.href = url;
};

export const refreshAndRefetchAccessToken = () => {
  removeItemFromLocalStorage("accessToken");
  removeItemFromLocalStorage(LOOKER_ACCESS_TOKEN);
  window.location.reload();
};

export const logout = () => {
  cleanUp();
  const url = getAccountAppUrl();
  window.location.href = url;
};

// export const getLookerAccessToken = () =>
//   localStorage.getItem(LOOKER_ACCESS_TOKEN);

// export const saveLookerAccessToken = (token) => {
//   localStorage.setItem(LOOKER_ACCESS_TOKEN, token);
// };

export const setLocalStorageFromCookies = () => {
  const refreshToken = getCookie("refreshToken")
  const email = getCookie("email")
  const identityProvider = getCookie("identityProvider")
  if (refreshToken) {
    localStorage.setItem("refreshToken", refreshToken);
  }
  if (email) {
    localStorage.setItem("email", email);
    Mixpanel.identifyUser(email);
  }
  if (identityProvider) {
    localStorage.setItem("identityProvider", identityProvider);
  }
  cleanUpUACookies();
};
