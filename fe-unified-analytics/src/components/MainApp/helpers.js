import { LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from "../../constants/AppConstants"
import {
  CAMPAIGN_PERFORMANCE_COLUMN_DEFAULTS,
  CAMPAIGN_PERFORMANCE_GLOBAL_FILTERS,
  CAMPAIGN_PERFORMANCE_VIEW,
  CAMPAIGN_REPORT_TITLE,
  INIT_CAMPAIGN_FIELDS,
  INIT_JOB_PERFORMANCE_FIELDS,
  JOB_PERFORMANCE_COLUMN_DEFAULTS,
  JOB_PERFORMANCE_GLOBAL_FILTERS,
  JOB_PERFORMANCE_VIEW,
  JOB_SPONSORSHIP_REPORT_TITLE,
  UNIFIED_ANALYTICS_REPORT_MODEL
} from "../../constants/ReportsConstants";

const PAGE_TYPE = {
  AGENCY_SUMMARY: "AGENCY_SUMMARY",
  CLIENT_SUMMARY: "CLIENT_SUMMARY",
  CAMPAIGN_SUMMARY: "CAMPAIGN_SUMMARY",
  JOB_GROUP_SUMMARY: "JOB_GROUP_SUMMARY",
};

export const JOB_OPTIONS = [
  { id: 1, title: "View jobs", icon: "link" },
  { id: 2, title: "View job group insights", icon: "link" }
]

const CAMPAIGN_ADDITIONAL_FIELDS = ["entity_performance.currency"]
const JOB_ADDITIONAL_FIELDS = ["job_performance.currency", "job_performance.job_id"]

export const getEntityCountPayload = (entityDataObj) => {
  const nonEmptyEntities = Object.keys(entityDataObj).filter(
    (entityKey) => entityDataObj[entityKey] !== ""
  );

  const entityPayload = {
    filters: nonEmptyEntities.map((entityKey) => ({
      operator: "IN",
      field: entityKey,
      values: entityDataObj[entityKey].split(","),
    })),
    projectionFields: [],
  };
  return entityPayload;
};

export const getPageType = ({ clientId, campaignId, jobGroupId }) => {
  if (!!jobGroupId) {
    return PAGE_TYPE.JOB_GROUP_SUMMARY;
  }
  if (!!campaignId) {
    return PAGE_TYPE.CAMPAIGN_SUMMARY;
  }
  if (!!clientId) {
    return PAGE_TYPE.CLIENT_SUMMARY;
  }
  return PAGE_TYPE.AGENCY_SUMMARY;
};

export const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_REPORT_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.PRE_PROD];
  return model;
};

export const getTokenExpirationTime = (token) => {
  if (!token) {
    return null;
  }

  const tokenParts = token.split(".");
  if (tokenParts.length !== 3) {
    return null;
  }

  const payload = JSON.parse(atob(tokenParts[1]));
  if (!payload.exp) {
    return null;
  }

  // Convert the expiration time from seconds to milliseconds
  const expirationTime = payload.exp * 1000;

  return new Date(expirationTime);
};
