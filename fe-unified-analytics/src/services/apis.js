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

import { HIERARCHY_CRM, HIERARCHY_CS, HIERARCHY_PROGRAMMATIC } from "./sample"

export const getAccessToken = (payload) => {
  return userClient.post("/account/token", payload, {
    headers: {
      refreshToken: getItemFromLocalStorage(REFRESH_TOKEN_LS_KEY),
    },
  });
};

export const getProductsForUser = () => {
  // return unifiedServiceClient.get("/product", {
  //   headers: {
  //     Authorization: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
  //   },
  // });
  return Promise.resolve({
    data: [
      "PROGRAMMATIC",
      "CS",
      "CRM",
      "UNIFIEDVIEW"
    ]
  })
};

export const getLookerEmbeddedURL = (productId, params) => {
  // if (productId === PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey) {
  //   return campaignManagementClient.get("/sso/embed-url", {
  //     headers: {
  //       accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
  //       embedDomain: window.location.origin,
  //     },
  //     params: { ...params },
  //   });
  // }
  // return unifiedServiceClient.get(`/${productId}/sso/embed-url`, {
  //   headers: {
  //     accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
  //     embedDomain: window.location.origin,
  //   },
  //   params: { ...params },
  // });

  return Promise.resolve({
    data: {
      "embedUrl": "https://looker.analytics.joveo.com/login/embed/%2Fembed%2Fdashboards%2Fui_client_dashboard_pre_prod%3A%3Aclient_with_all_performance%3Fsdk%3D2%26agencyId%3Duber%26embed_domain%3Dhttps%3A%2F%2Ffe-unified-analytics-v1.prod.joveo.com?permissions=%5B%22see_looks%22%2C%22see_lookml_dashboards%22%2C%22see_user_dashboards%22%2C%22access_data%22%2C%22download_without_limit%22%2C%22schedule_look_emails%22%2C%22schedule_external_look_emails%22%5D&models=%5B%22ui_client_dashboard_pre_prod%22%2C%22ui_client_dashboard_prod%22%2C%22market_insights%22%2C%22interactive_insights%22%5D&signature=6XzWaH%2Bn%2Flu35G37mCocdIILOX8%3D&nonce=%22ad41d53ded922a57cf965534ca030434%22&time=1716206930&session_length=2592000&external_user_id=%22chakradhar%2Bpreprod%40joveo.com%22&access_filters=%7B%7D&first_name=%22Chakri%22&last_name=%22R%22&group_ids=%5B%227%22%5D&user_attributes=%7B%22access_clients%22%3A%22%25%2CNone%22%2C%22email%22%3A%22chakradhar%2Bpreprod%40joveo.com%22%2C%22locale%22%3A%22en%22%2C%22access_agencies%22%3A%22ripple-eur%2Cripple%2Cwellsfargo-usd%2Cadecco-belgium%2Cadecco-germany%2CUberCorporate%2Cadecco-canada%2Cjoveo-test%2Crsremea%2Cuber%2Cgeico%22%7D&force_logout_login=true",
      "hostUrl": "https://looker.analytics.joveo.com//embed/dashboards/${dashboard}",
      "primaryCurrency": "USD",
      "timezone": "Asia/Kolkata",
      "showPublisherFilter": true,
      "showMarketInsights": true,
      "exchangeVisibility": "N/A",
      "dashboards": {
        "careerSite": {
          "name": "careerSite",
          "id": "career-site::career_site"
        },
        "crm": {
          "name": "crm",
          "id": "crm::crm"
        },
        "publisherAnalysis": {
          "name": "publisherAnalysis",
          "id": "ui_client_dashboard_pre_prod::view_more_publisher_analysis"
        },
        "comparisonAnalysis": {
          "name": "comparisonAnalysis",
          "id": "ui_client_dashboard_pre_prod::view_more_comparison_analysis"
        },
        "client": {
          "name": "client",
          "id": "ui_client_dashboard_pre_prod::client_with_all_performance"
        },
        "campaign": {
          "name": "campaign",
          "id": "ui_client_dashboard_pre_prod::campaign_with_all_performance"
        },
        "rationalDistributionTime": {
          "name": "rationalDistributionTime",
          "id": "ui_client_dashboard_pre_prod::view_more_rational_distribution_timing"
        },
        "jobGroup": {
          "name": "jobGroup",
          "id": "ui_client_dashboard_pre_prod::jobgroup_with_all_performance"
        },
        "marketInsights": {
          "name": "marketInsights",
          "id": "market_insights::market_insights"
        },
        "sourceWise": {
          "name": "sourceWise",
          "id": "ui_client_dashboard_pre_prod::view_more_source_wise"
        },
        "jobCompensation": {
          "name": "jobCompensation",
          "id": "ui_client_dashboard_pre_prod::view_more_job_compensation"
        },
        "hiringFunnel": {
          "name": "hiringFunnel",
          "id": "ui_client_dashboard_pre_prod::view_more_hiring_funnel"
        },
        "rationalDistributionLocation": {
          "name": "rationalDistributionLocation",
          "id": "ui_client_dashboard_pre_prod::view_more_rational_distribution_location"
        }
      },
      "additionalDashboards": [
        {
          "name": "Center HealthCare Report",
          "id": "ui_client_dashboard_prod::centers_healthcare_report"
        }
      ]
    }
  })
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
    // return campaignManagementClient.get("/hierarchy", {
    //   headers: {
    //     accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    //   },
    // });
    return Promise.resolve(HIERARCHY_PROGRAMMATIC)
  }
  if (productId === CAREER_SITE_IDENTIFIERS.apiIdentifierKey) {
    return Promise.resolve(HIERARCHY_CS)
  }
  if (productId === CRM_IDENTIFIERS.apiIdentifierKey) {
    return Promise.resolve(HIERARCHY_CRM)
  }
  return Promise.resolve(HIERARCHY_CS)
  // return unifiedServiceClient.get(`/${productId}/hierarchy`, {
  //   headers: {
  //     accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
  //   },
  // });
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
