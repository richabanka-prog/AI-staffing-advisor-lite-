import { LOOKER_ACCESS_TOKEN } from "./axiosClient";
import { removeItemFromLocalStorage } from "./commonHelper";

const getAccountAppUrl = () => {
  if (window.location.origin.includes("localhost")) {
    return "http://localhost:4300";
  }

  let runtimeConf = window.__RUNTIME_CONFIG__;
  return runtimeConf ? runtimeConf.ACCOUNTS_APP_URL : window.location.origin.replace("analytics", "accounts");
};

export const redirectToAccountApp = () => {
  const redirectURL = `${window.location.origin}`;

  const url = `${getAccountAppUrl()}/validate?redirect=${redirectURL}&productId=unifiedanalytics`;
  window.location.href = url;
};

export const cleanUp = () => {
  removeItemFromLocalStorage("accessToken");
  removeItemFromLocalStorage("email");
  removeItemFromLocalStorage("refreshToken");
};

export const logoutFromUAApp = () => {
  cleanUp();
  redirectToAccountApp();
};

export const logoutAndInvalidate = () => {
  cleanUp();
  const url = `${getAccountAppUrl()}/validate?redirect=${window.location.origin
    }&productId=unifiedanalytics&invalidate=true`;
  window.location.href = url;
};

export const logout = () => {
  cleanUp();
  const url = getAccountAppUrl();
  window.location.href = url;
};

export const saveLookerAccessToken = (token) => {
  localStorage.setItem(LOOKER_ACCESS_TOKEN, token)
}
