import { LOOKER_FILTER_INITIAL_VALUES, LOOKER_FILTER_KEYS, UNIFIED_ANALYTICS_ORIGIN } from "../../constants/AppConstants"
import { REPORTS_TABS, UNIFIED_ANALYTICS_REPORT_MODEL } from "../../constants/ReportsConstants";
import { getFiltersFromQueryString } from "../../utils/helpers";

const GLOBAL_FILTERS = [
  LOOKER_FILTER_KEYS.AGENCY_ID,
  LOOKER_FILTER_KEYS.CLIENT_ID,
  LOOKER_FILTER_KEYS.CAMPAIGN_ID,
  LOOKER_FILTER_KEYS.JOB_GROUP_ID
]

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

export const processHierarchyData = (hierarchyData) => {
  if (!hierarchyData || hierarchyData.length === 0) {
    return [];
  }

  const processedData = hierarchyData.map((hierarchyDataObj) => {
    let value = hierarchyDataObj.name
    if (!!hierarchyDataObj?.subAccount) {
      value += ` - ${hierarchyDataObj.subAccount}`
    }
    if (!!hierarchyDataObj?.currency?.name && !!hierarchyDataObj?.currency?.unicode) {
      value += ` - ${hierarchyDataObj.currency.unicode} ${hierarchyDataObj.currency.name}`
    }
    return {
      ...hierarchyDataObj,
      value,
    }
  });

  return processedData
}

export const getLookerFilteWithoutDashboardId = (filters) => {
  const filtersCopy = { ...filters };
  delete filtersCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return filtersCopy;
};

export const doesDefaultFilterExist = (filters, location) => {
  const reports = REPORTS_TABS.map(item => item.title)
  const analyticsViews = filters.filter(item => !reports.includes(item.dashboardId))
  const reportsViews = filters.filter(item => reports.includes(item.dashboardId))
  const viewsToSearch = location.pathname.includes("report") ? reportsViews : location.pathname === "/" ? analyticsViews : []
  return viewsToSearch.find(item => !!item.isDefault)
}

export const doesFilterIdExist = (filters, filterId, location) => {
  const reports = REPORTS_TABS.map(item => item.title)
  const analyticsViews = filters.filter(item => !reports.includes(item.dashboardId))
  const reportsViews = filters.filter(item => reports.includes(item.dashboardId))
  const isReport = location.pathname.includes("report")
  if (!isReport) return !!analyticsViews?.find(item => item.filterId === filterId)
  const reportTab = REPORTS_TABS.find(item => location.pathname.includes(item.redirect))
  if (!reportTab) return false
  return !!reportsViews?.find(item => item.filterId === filterId && item.dashboardId === reportTab.title)
}

export const doesFilterExistForParams = (filters, params, location) => {
  const reports = REPORTS_TABS.map(item => item.title)
  const analyticsViews = filters.filter(item => !reports.includes(item.dashboardId))
  const reportsViews = filters.filter(item => reports.includes(item.dashboardId))
  const viewsToSearch = location.pathname.includes("report") ? reportsViews : analyticsViews
  return viewsToSearch.find(item => {
    const filterMap = getFiltersFromQueryString(item.value)
    return GLOBAL_FILTERS.every(gf => (!!filterMap[gf] && !!params[gf]) ? (filterMap[gf] === params[gf]) : ((!filterMap[gf] && !params[gf]) ? true : false))
  })
}

export const hasFilterBeenChangedOrApplied = (prev, current) => {
  return (!prev?.[LOOKER_FILTER_KEYS.FILTER_ID] && !!current?.[LOOKER_FILTER_KEYS.FILTER_ID]) ||
    ((!!prev?.[LOOKER_FILTER_KEYS.FILTER_ID] && !!current?.[LOOKER_FILTER_KEYS.FILTER_ID]) &&
      (prev?.[LOOKER_FILTER_KEYS.FILTER_ID] !== current?.[LOOKER_FILTER_KEYS.FILTER_ID]))
}

export const hasNavFiltersChanged = (prev, current) => {
  const prevFull = { ...LOOKER_FILTER_INITIAL_VALUES, ...prev }
  const currentFull = { ...LOOKER_FILTER_INITIAL_VALUES, ...current }
  return !!currentFull?.[LOOKER_FILTER_KEYS.AGENCY_ID] &&
    (
      (prevFull?.[LOOKER_FILTER_KEYS.AGENCY_ID] !== currentFull?.[LOOKER_FILTER_KEYS.AGENCY_ID]) ||
      (prevFull?.[LOOKER_FILTER_KEYS.CLIENT_ID] !== currentFull?.[LOOKER_FILTER_KEYS.CLIENT_ID]) ||
      (prevFull?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] !== currentFull?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) ||
      (prevFull?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] !== currentFull?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID])
    )
  // (prev?.[LOOKER_FILTER_KEYS.FILTER_ID] === current?.[LOOKER_FILTER_KEYS.FILTER_ID]))
}

export const hasGlobalFiltersChanged = (prev, current) => {
  return !!current?.[LOOKER_FILTER_KEYS.AGENCY_ID] &&
    ((prev?.[LOOKER_FILTER_KEYS.AGENCY_ID] !== current?.[LOOKER_FILTER_KEYS.AGENCY_ID]) ||
      (prev?.[LOOKER_FILTER_KEYS.CLIENT_ID] !== current?.[LOOKER_FILTER_KEYS.CLIENT_ID]) ||
      (prev?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] !== current?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) ||
      (prev?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID] !== current?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) ||
      (prev?.[LOOKER_FILTER_KEYS.CURRENCY_RATE] !== current?.[LOOKER_FILTER_KEYS.CURRENCY_RATE]) ||
      ((!!prev?.[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] && !!current?.[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY]) &&
        (prev?.[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] !== current?.[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY])) &&
      (prev?.[LOOKER_FILTER_KEYS.FILTER_ID] === current?.[LOOKER_FILTER_KEYS.FILTER_ID]))
}

export const hasFilterLevelChanged = (prev, current) => {
  const prevChangeCount = GLOBAL_FILTERS.findIndex(item => !prev[item])
  const currentChangeCount = GLOBAL_FILTERS.findIndex(item => !current[item])
  return prevChangeCount !== currentChangeCount
}

export const hasFiltersChangedInSavedFilter = (filterId, filters, params) => {
  const filter = filters?.find(item => item?.filterId === filterId)
  const filterMap = getFiltersFromQueryString(filter?.value)
  if (!!filterMap) {
    const hasChanged = hasNavFiltersChanged(filterMap, params)
    return hasChanged
  }
  return false
}

export const searchFiltersForParams = (filters, params, type = "dashboard") => {
  const reportTitles = REPORTS_TABS.map(item => item.title)
  const dbFilters = filters.filter(item => !reportTitles.includes(item.dashboardId))
  const reportFilters = filters.filter(item => reportTitles.includes(item.dashboardId))
  const filtersByType = type === "dashboard" ? dbFilters : reportFilters
  return filtersByType?.find(item => {
    const itemFilterMap = getFiltersFromQueryString(item?.value)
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
