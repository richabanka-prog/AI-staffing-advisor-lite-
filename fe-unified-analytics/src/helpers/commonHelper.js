import {
  getAccessToken,
  getLookerEmbeddedURL,
  getHierarchyData,
  getEntityCount,
  getReportsMetrics,
  getSuggestions,
  getLookerAccessToken,
  getSuggestionsFromQuery
} from "../services/apis";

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

  const identityProvider = localStorage.getItem('identityProvider');
  if (
    identityProvider
    && identityProvider !== 'undefined'
    && identityProvider !== 'null') {
    payload['identityProvider'] = identityProvider
  }

  const apiResponse = await getAccessToken(payload);
  const accessToken = apiResponse?.data?.accessToken;
  await setKeyValueLocalStorage("accessToken", accessToken);
  return accessToken;
};

export const fetchLookerEmbededURL = async (params) => {
  try {
    const apiResponse = await getLookerEmbeddedURL(params);
    return apiResponse?.data;
  } catch (error) {
    console.log("error", error);
  }
};

export const fetchLookerAccessToken = async () => {
  try {
    const apiResponse = await getLookerAccessToken();
    return apiResponse?.data;
  } catch (error) {
    console.log("error", error);
  }
}

export const handleFetchAndSaveAccessToken = async () => {
  if (!localStorage.getItem("accessToken")) {
    await fetchAndSaveAccessToken();
  }
};

export const fetchHierarchyData = async () => {
  try {
    const apiResponse = await getHierarchyData();
    return apiResponse?.data?.data;
  } catch (error) {
    console.log("error", error);
  }
};

export const fetchEntityCountData = async (payload, pageType) => {
  try {
    const apiResponse = await getEntityCount(payload, pageType);
    return apiResponse?.data;
  } catch (error) {
    console.log("error", error);
  }
};

export const fetchReportsMetrics = async (payload) => {
  try {
    const apiResponse = await getReportsMetrics(payload);
    return apiResponse?.data;
  } catch (error) {
    console.log("error", error);
  }
}

export const fetchSuggestions = async (payload) => {
  try {
    const apiResponse = await getSuggestionsFromQuery(payload);
    return apiResponse?.data;
  } catch (error) {
    console.log("error", error);
  }
}
