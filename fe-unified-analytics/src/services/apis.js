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
  viewsClient
} from "../helpers/axiosClient";

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: localStorage.getItem("refreshToken"),
    },
  });
};

export const getLookerEmbeddedURL = (params) => {
  return unifiedAnalyticsClient.get("/sso/embedded-url", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
      embedDomain: window.location.origin,
    },
    params: { ...params },
  });
};

export const getLookerAccessToken = () => {
  return unifiedAnalyticsClient.get("/token", {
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

export const getAdditionalDashboards = () => {
  return unifiedAnalyticsClient.get("/additional-dashboards", {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  })
}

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

export const getViews = () => {
  return viewsClient.get(`views`, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
};

export const editView = (payload) => {
  return viewsClient.put(`views`, payload, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
};

export const deleteView = (viewId) => {
  return viewsClient.delete(`views/${viewId}`, {
    headers: {
      accessToken: localStorage.getItem("accessToken"),
    },
  });
};
