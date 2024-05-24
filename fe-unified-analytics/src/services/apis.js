import { REFRESH_TOKEN_LS_KEY, ACCESS_TOKEN_LS_KEY, LOOKER_ACCESS_TOKEN_LS_KEY, PROGRAMMATIC_IDENTIFIERS, CAREER_SITE_IDENTIFIERS, CRM_IDENTIFIERS } from "../constants/AppConstants";
import {
  userClient,
  unifiedAnalyticsClient,
  campaignManagementClient,
  fnaDashboardClient,
  lookerApiClient,
  jobsClient,
  publisherManagementClient,
  jobLocationServiceClient,
  unifiedServiceClient,
} from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/commonHelper";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: getItemFromLocalStorage(REFRESH_TOKEN_LS_KEY),
    },
  });
};

export const getProductsForUser = () => {
  return unifiedServiceClient.get("/products", {
    headers: {
      Authorization: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getLookerEmbeddedURL = (productId, params) => {
  if (productId === PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey) {
    return campaignManagementClient.get("/sso/embed-url", {
      headers: {
        accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
        embedDomain: window.location.origin,
      },
      params: { ...params },
    });
  }
  return unifiedServiceClient.get(`/${productId}/sso/embed-url`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
      embedDomain: window.location.origin,
    },
    params: { ...params },
  });
};

export const getLookerAccessToken = () => {
  return unifiedAnalyticsClient.get("/user", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getHierarchyData = (productId) => {
  if (productId === PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey) {
    return campaignManagementClient.get("/hierarchy", {
      headers: {
        accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
      },
    });
  }
  return unifiedServiceClient.get(`/${productId}/hierarchy`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
}

export const getEntityCount = (payload, pageType) => {
  return fnaDashboardClient.post(
    `/entity-count/summary?pageType=${pageType}`,
    payload,
    {
      headers: {
        accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
      },
    }
  );
};

export const getQueryDetails = (queryId) => {
  return lookerApiClient.get(`queries/${queryId}`, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getLookerData = (payload) => {
  return lookerApiClient.post("queries/run/json", payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY)
    },
  });
};

export const getReportsDownloadUsingRunInlineQuery = (payload) => {
  return lookerApiClient.post("queries/run/csv", payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getSuggestions = (model, field, params) => {
  return lookerApiClient.get(
    `models/${model}/views/view_combined_event/fields/${field}/suggestions`,
    {
      params,
      headers: {
        Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
      },
    }
  );
};

export const getReportsQuery = (payload) => {
  return lookerApiClient.post("queries", payload, {
    headers: {
      Authorization: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getCIFFields = (clientId) => {
  return campaignManagementClient.get(`/clients/${clientId}/cifs`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getActiveJobsSuggestions = (params) => {
  return jobsClient.get("jobs/job-type-ahead", {
    headers: {
      AccessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getInactiveJobsSuggestions = (params) => {
  return jobsClient.get("inactive/jobs/job-type-ahead", {
    headers: {
      AccessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getPublisherSuggestions = (params) => {
  return publisherManagementClient.get("/publishers/typeahead", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const getJobScore = (clientId, jobId) => {
  return jobLocationServiceClient.get(`/client/${clientId}/job/${jobId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getFilters = (params) => {
  return unifiedAnalyticsClient.get("/filters", {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

export const createFilter = (payload) => {
  return unifiedAnalyticsClient.post("/filters", payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    }
  });
};

export const editFilter = ({ filterId, payload }) => {
  return unifiedAnalyticsClient.put(`/filter/${filterId}`, payload, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const deleteFilter = ({ filterId, params }) => {
  return unifiedAnalyticsClient.delete(`/filter/${filterId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
    params,
  });
};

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
