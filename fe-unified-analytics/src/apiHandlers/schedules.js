import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getScheduledReports = () => {
  return unifiedServiceClient.get("scheduled-plans", {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const scheduleReport = ({ payload, productId, once = false }) => {
  const url = `${productId}/scheduled-plans${!!once ? "/run-once" : ""}`;
  return unifiedServiceClient.post(url, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const editScheduledReport = ({ scheduleId, payload }) => {
  return unifiedServiceClient.patch(`scheduled-plans/${scheduleId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const deleteScheduledReport = (scheduleId) => {
  return unifiedServiceClient.delete(`scheduled-plans/${scheduleId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const scheduleReportForReports = ({ reportId, payload, once = false }) => {
  const url = `scheduled-plans/reports/${reportId}${!!once ? "/run-once" : ""}`;
  return unifiedServiceClient.post(url, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const editScheduledReportForReports = ({ scheduleId, payload }) => {
  return unifiedServiceClient.patch(`/scheduled-plans/${scheduleId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const deleteScheduledReportForReports = (scheduleId) => {
  return unifiedServiceClient.delete(`/scheduled-plans/${scheduleId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};
