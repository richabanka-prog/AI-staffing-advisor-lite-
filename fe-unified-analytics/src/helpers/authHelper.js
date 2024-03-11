import { clarity } from "react-microsoft-clarity";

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

const cleanUpCookies = () => {
  if (window["safari"] !== undefined) {
    document.cookie = `refreshToken=; expires=${new Date(
      0
    ).toUTCString()};  domain=joveo.com`;
    document.cookie = `email=; expires=${new Date(
      0
    ).toUTCString()};  domain=joveo.com`;
    document.cookie = `identityProvider=; expires=${new Date(
      0
    ).toUTCString()};  domain=joveo.com`;
  }
};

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

  const url = `${getAccountAppUrl()}/validate?redirect=${redirectURL}&productId=unifiedanalytics`;
  window.location.href = url;
};

export const cleanUp = () => {
  cleanUpCookies();
  removeItemFromLocalStorage("accessToken");
  removeItemFromLocalStorage("email");
  removeItemFromLocalStorage("refreshToken");
  removeItemFromLocalStorage(LOOKER_ACCESS_TOKEN);
  removeItemFromLocalStorage("identityProvider");
};

export const logoutFromUAApp = () => {
  cleanUp();
  redirectToAccountApp();
};

export const logoutAndInvalidate = () => {
  cleanUp();
  const url = `${getAccountAppUrl()}/validate?redirect=${
    window.location.origin
  }&productId=unifiedanalytics&invalidate=true`;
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

export const getLookerAccessToken = () =>
  localStorage.getItem(LOOKER_ACCESS_TOKEN);

export const saveLookerAccessToken = (token) => {
  localStorage.setItem(LOOKER_ACCESS_TOKEN, token);
};

export const setLocalStorageFromCookies = () => {
  console.log("setting local storage from cookies");
  const refreshToken = getCookie("refreshToken");
  const email = getCookie("email");
  const identityProvider = getCookie("identityProvider");
  if (refreshToken) {
    localStorage.setItem("refreshToken", refreshToken);
  }
  if (email) {
    localStorage.setItem("email", email);
    console.log("clarity", clarity);
       // Initialize Clarity with your project ID
   clarity.init("ij7y96rq1g");

   // Identify the user once the component mounts
   clarity.identify("USER_ID", {
     email
   });

  }
  if (identityProvider) {
    localStorage.setItem("identityProvider", identityProvider);
  }
  console.log("details from cookies", refreshToken, email, identityProvider);
};
