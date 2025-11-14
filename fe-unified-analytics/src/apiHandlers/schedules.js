import { lookerApiClient, unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOOKER_ACCESS_TOKEN_LS_KEY, ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getScheduledReports = (params) => {
  return lookerApiClient.get("scheduled_plans", {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const scheduleReport = (payload) => {
  return lookerApiClient.post("scheduled_plans", payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const scheduleReportOnce = (payload) => {
  return lookerApiClient.post("scheduled_plans/run_once", payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const editScheduledReport = ({ scheduleId, payload }) => {
  return lookerApiClient.patch(`scheduled_plans/${scheduleId}`, payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteScheduledReport = (scheduleId) => {
  return lookerApiClient.delete(`scheduled_plans/${scheduleId}`, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
}

export const getLookerQueryMap = () => {
  return unifiedServiceClient.get("/looker/queries", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const createLookerQueryMap = (payload) => {
  return unifiedServiceClient.post("/looker/queries", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    }
  });
};

export const deleteLookerQueryMap = (queryId) => {
  return unifiedServiceClient.delete(`/looker/queries/${queryId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getQueryDetails = (queryId) => {
  return lookerApiClient.get(`queries/${queryId}`, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};
