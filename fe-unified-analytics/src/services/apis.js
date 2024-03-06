import {
  userClient,
  unifiedAnalyticsClient,
  campaignManagementClient,
  fnaDashboardClient,
  lookerApiClient,
  LOOKER_ACCESS_TOKEN,
  jobsClient,
  publisherManagementClient,
  jobLocationServiceClient,
} from "../helpers/axiosClient";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: localStorage.getItem("refreshToken"),
    },
  });
};

export const getLookerEmbeddedURL = (params) => {
  return unifiedAnalyticsClient.get("/sso/embed-url", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
      embedDomain: window.location.origin,
    },
    params: { ...params },
  });
};

export const getLookerAccessToken = () => {
  return unifiedAnalyticsClient.get("/user", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
}

export const getHierarchyData = () => {
  return campaignManagementClient.get("/hierarchy", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
};

export const getEntityCount = (payload, pageType) => {
  return fnaDashboardClient.post(
    `/entity-count/summary?pageType=${pageType}`,
    payload,
    {
      headers: {
        accessToken: localStorage.getItem("accessToken"),
      },
    }
  );
};

export const getReportsMetrics = (payload) => {
  return lookerApiClient.post("queries/run/json", payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
};

export const getReportsDownloadUsingRunInlineQuery = (payload) => {
  return lookerApiClient.post("queries/run/csv", payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
};

export const getSuggestions = (model, field, params) => {
  return lookerApiClient.get(
    `models/${model}/views/view_combined_event/fields/${field}/suggestions`,
    {
      params,
      headers: {
        Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
      },
    }
  );
};

export const getReportsData = (payload) => {
  return lookerApiClient.post("queries/run/json", payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
};

export const getReportsQuery = (payload) => {
  return lookerApiClient.post("queries", payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
};

export const getCIFFields = (clientId) => {
  return campaignManagementClient.get(`/clients/${clientId}/cifs`, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
}

export const getSuggestionsFromQuery = (payload) => {
  return lookerApiClient.post("queries/run/json", payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
};

export const getActiveJobsSuggestions = (params) => {
  return jobsClient.get("jobs/job-type-ahead", {
    headers: {
      AccessToken: localStorage.getItem("accessToken"),
    },
    params
  });
};

export const getInactiveJobsSuggestions = (params) => {
  return jobsClient.get("inactive/jobs/job-type-ahead", {
    headers: {
      AccessToken: localStorage.getItem("accessToken"),
    },
    params
  });
};

export const getPublisherSuggestions = (params) => {
  return publisherManagementClient.get("/publishers/typeahead", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
    params
  });
};

export const getJobScore = (clientId, jobId) => {
  return jobLocationServiceClient.get(`/client/${clientId}/job/${jobId}`, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
};

export const getFilters = (params) => {
  return unifiedAnalyticsClient.get("/filters", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
    params
  });
};

export const createFilter = (payload) => {
  return unifiedAnalyticsClient.post("/filters", payload, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    }
  });
};

export const editFilter = ({ filterId, payload }) => {
  return unifiedAnalyticsClient.put(`/filter/${filterId}`, payload, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
    params
  });
};

export const deleteFilter = ({ filterId, params }) => {
  return unifiedAnalyticsClient.delete(`/filter/${filterId}`, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
    params
  });
};

export const getScheduledReports = (params) => {
  return lookerApiClient.get("scheduled_plans", {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
}

export const scheduleReport = (payload) => {
  return lookerApiClient.post("scheduled_plans", payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
    params
  });
}

export const scheduleReportOnce = (payload) => {
  return lookerApiClient.post("scheduled_plans/run_once", payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
}

export const editScheduledReport = ({ scheduleId, payload }) => {
  return lookerApiClient.patch(`scheduled_plans/${scheduleId}`, payload, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
}

export const deleteScheduledReport = (scheduleId) => {
  return lookerApiClient.delete(`scheduled_plans/${scheduleId}`, {
    headers: {
      Authorization: localStorage.getItem(LOOKER_ACCESS_TOKEN),
    },
  });
}
