import {
  getAccessToken,
  getLookerEmbeddedURL,
  getHierarchyData,
} from "../services/apis";
import { logoutFromUAApp } from "./authHelper";

export const getFormattedDate = (date) => {
  const formattedDay = new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
  });
  const formattedMonth = new Date(date).toLocaleDateString(undefined, {
    month: "short",
  });
  const formattedYear = new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
  });
  return formattedDay + " " + formattedMonth + ", " + formattedYear;
};

export const removeItemFromLocalStorage = (key) => localStorage.removeItem(key);

export const setKeyValueLocalStorage = (key, value) =>
  localStorage.setItem(key, value);

export const fetchAndSaveAccessToken = async () => {
  if (localStorage.getItem("accessToken")) {
    return localStorage.getItem("accessToken");
  }

  const payload = {
    email: localStorage.getItem("email"),
    productId: "unifiedanalytics",
  };
  const apiResponse = await getAccessToken(payload);
  const accessToken = apiResponse?.data?.accessToken;
  await setKeyValueLocalStorage("accessToken", accessToken);
  return accessToken;
};

export const fetchLookerEmbededURL = async () => {
  try {
    const apiResponse = await getLookerEmbeddedURL();
    return apiResponse?.data?.url;
  } catch (error) {
    console.log("error", error);
  }
};

export const handleFetchAndSaveAccessToken = async () => {
  if (
    !localStorage.getItem("refreshToken") &&
    !localStorage.getItem("accessToken")
  ) {
    logoutFromUAApp();
  }
  if (!localStorage.getItem("refreshToken")) {
    logoutFromUAApp();
  }
  if (!localStorage.getItem("accessToken")) {
    await fetchAndSaveAccessToken();
  }
};

export const fetchHierarchyData = async () => {
  try {
    const apiResponse = await getHierarchyData();
    console.log("fetchMetadata", apiResponse);
    return apiResponse?.data?.url;
  } catch (error) {
    console.log("error", error);
  }
};
