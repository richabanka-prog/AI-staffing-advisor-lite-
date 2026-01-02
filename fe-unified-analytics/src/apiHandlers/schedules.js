import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getScheduledReports = () => {
  return unifiedServiceClient.get("scheduled-plans", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const scheduleReport = ({ payload, productId, once = false }) => {
  const url = `${productId}/scheduled-plans${!!once ? "/run-once" : ""}`
  return unifiedServiceClient.post(url, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const editScheduledReport = ({ scheduleId, payload }) => {
  return unifiedServiceClient.patch(`scheduled-plans/${scheduleId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteScheduledReport = (scheduleId) => {
  return unifiedServiceClient.delete(`scheduled-plans/${scheduleId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
}


export const scheduleReportForReports = ({ reportId, payload, once = false }) => {
  const url = `scheduled-plans/reports/${reportId}${!!once ? "/run-once" : ""}`
  return unifiedServiceClient.post(url, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const editScheduledReportForReports = ({ scheduleId, payload }) => {
  return unifiedServiceClient.patch(`/scheduled-plans/${scheduleId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteScheduledReportForReports = (scheduleId) => {
  return unifiedServiceClient.delete(`/scheduled-plans/${scheduleId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
}
