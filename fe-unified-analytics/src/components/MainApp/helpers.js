import { LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from "../../constants/AppConstants"
import { REPORTS_TABS, UNIFIED_ANALYTICS_REPORT_MODEL } from "../../constants/ReportsConstants";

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
    UNIFIED_ANALYTICS_REPORT_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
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


export const getLookerFilteWithoutDashboardId = (filters) => {
  const filtersCopy = { ...filters };
  delete filtersCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return filtersCopy;
};

export const searchHierarchyData = (hierarchy, filters) => {
  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobgroupId = "",
  } = filters || {};
  if (!!agencyId && !!hierarchy) {
    for (const agency of hierarchy) {
      if (!!agencyId && agency.id !== agencyId) continue
      if (!clientId) {
        return {
          id: {
            [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id
          },
          name: {
            [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.name
          }
        }
      }
      for (const client of agency.clients) {
        if (!!clientId && client.id !== clientId) continue
        if (!campaignId) {
          return {
            id: {
              [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
              [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id
            },
            name: {
              [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.name,
              [LOOKER_FILTER_KEYS.CLIENT_ID]: client.name
            }
          }
        }
        for (const campaign of client.campaigns) {
          if (!!campaignId && campaign.id !== campaignId) continue
          if (!jobgroupId) {
            return {
              id: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.id
              },
              name: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.name,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.name,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.name
              }
            }
          }
          for (const jobGroup of campaign.jobGroups) {
            if (!!jobgroupId && jobGroup.id !== jobgroupId) continue
            return {
              id: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.id,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.id,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.id,
                [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroup.id
              },
              name: {
                [LOOKER_FILTER_KEYS.AGENCY_ID]: agency.name,
                [LOOKER_FILTER_KEYS.CLIENT_ID]: client.name,
                [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaign.name,
                [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroup.name
              }
            }
          }
        }
      }
    }
  }
  return null
}

export const hasFilterChanged = (prev, current) => {
  return (!!prev?.[LOOKER_FILTER_KEYS.FILTER_ID] && !!current?.[LOOKER_FILTER_KEYS.FILTER_ID]) &&
    (prev?.[LOOKER_FILTER_KEYS.FILTER_ID] !== current?.[LOOKER_FILTER_KEYS.FILTER_ID])
}

export const hasFilterBeenApplied = (prev, current) => {
  return (!prev?.[LOOKER_FILTER_KEYS.FILTER_ID] && !!current?.[LOOKER_FILTER_KEYS.FILTER_ID])
}

export const hasGlobalFiltersChanged = (prev, current) => {
  return !!current?.[LOOKER_FILTER_KEYS.AGENCY_ID] &&
    ((prev?.[LOOKER_FILTER_KEYS.AGENCY_ID] !== current?.[LOOKER_FILTER_KEYS.AGENCY_ID]) ||
      (prev?.[LOOKER_FILTER_KEYS.CLIENT_ID] !== current?.[LOOKER_FILTER_KEYS.CLIENT_ID]) ||
      (prev?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] !== current?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) ||
      (prev?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] !== current?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) &&
      (prev?.[LOOKER_FILTER_KEYS.FILTER_ID] === current?.[LOOKER_FILTER_KEYS.FILTER_ID]))
}

export const doesGlobalFiltersExist = (filters) => {
  const {
    [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
  } = filters || {};
  return !!agencyId || !!clientId || !!campaignId || !!jobGroupId
}

export const searchFiltersForParams = (filters, params, type = "dashboard") => {
  const reportTitles = REPORTS_TABS.map(item => item.title)
  const dbFilters = filters.filter(item => !reportTitles.includes(item.dashboardId))
  const reportFilters = filters.filter(item => reportTitles.includes(item.dashboardId))
  const filtersByType = type === "dashboard" ? dbFilters : reportFilters
  return filtersByType?.find(item => {
    const itemFilterMap = item?.value.split("&").reduce((acc, item) => {
      const [key, value] = item.split("=")
      return {
        ...acc,
        [key]: value
      }
    }, {})
    const filterKeys = [LOOKER_FILTER_KEYS.AGENCY_ID, LOOKER_FILTER_KEYS.CLIENT_ID, LOOKER_FILTER_KEYS.CAMPAIGN_ID, LOOKER_FILTER_KEYS.JOB_GROUP_ID]
    return filterKeys.every(key => {
      if ((!!itemFilterMap?.[key]) && (!!params?.[key])) {
        return itemFilterMap[key] === params[key]
      }
      else if ((!itemFilterMap?.[key]) && !(params?.[key])) {
        return true
      }
      return false
    })
  })
}
