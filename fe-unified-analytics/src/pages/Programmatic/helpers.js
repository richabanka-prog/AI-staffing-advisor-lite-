import { WIDGET_IDENTIFIER as PERFORMANCE_METRICS_WIDGET_IDENTIFIER } from "../ProgrammaticAPI/apiBuilders/PerformanceMetrics";
import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants"
import { JOB_DIMENSION_OPTIONS_HOME } from "../../constants/ReportsConstants";

const PAGE_TYPE = {
  AGENCY_SUMMARY: "AGENCY_SUMMARY",
  CLIENT_SUMMARY: "CLIENT_SUMMARY",
  CAMPAIGN_SUMMARY: "CAMPAIGN_SUMMARY",
  JOB_GROUP_SUMMARY: "JOB_GROUP_SUMMARY",
};

const COLUMN_AND_ORDER_FILTER_KEYS = ["fields", "columnFilters", "order"]

export const WIDGET_LOCAL_FILTERS = {
  compareDatePeriod: "Daily",
  sourceWiseDatePeriod: "Daily",
  periodOverPeriodDatePeriod: "Daily",
  periodSelection: "pp",
  performanceBreakdownSort: "Less clicks",
  performanceBreakdownLevel: "Clients"
}

export const getWidgetLocalFilters = (dashboards, globalFilters) => {
  const programmaticMain = dashboards?.programmatic?.main
  const performanceMetricsWidget = programmaticMain?.find(item => item.widgetId.startsWith(PERFORMANCE_METRICS_WIDGET_IDENTIFIER))
  const config = JSON.parse(performanceMetricsWidget?.widgetConfig || "{}")
  const level = (() => {
    if (!!globalFilters?.[LOOKER_FILTER_KEYS.CAMPAIGN_ID] || !!globalFilters?.[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
      return "Jobgroups"
    }
    if (!!globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID]) {
      return "Campaigns"
    }
    return config?.defaultFilters?.level || "Clients"
  })()
  return {
    compareDatePeriod: "Daily",
    sourceWiseDatePeriod: "Daily",
    periodOverPeriodDatePeriod: "Daily",
    periodSelection: "pp",
    performanceBreakdownSort: config?.defaultFilters?.sort || "Less clicks",
    performanceBreakdownLevel: level
  }
}

export const getAdvancedFiltersFromFilters = (filterId, views, options = []) => {
  if (!filterId || !views?.length) return []
  const currentView = views.find(item => item.filterId === filterId)
  if (!!currentView) {
    const filtersInView = Object.fromEntries(new URLSearchParams(currentView.value))
    const optionsKeys = options.map(item => item.filter)
    const globalFilters = [...Object.values(LOOKER_FILTER_KEYS), ...COLUMN_AND_ORDER_FILTER_KEYS]
    const advancedFilters = Object.keys(filtersInView)
      .filter(item => !globalFilters.includes(item) && (options?.length ? !!optionsKeys.includes(item) : true))
      .map(item => ({ [item]: filtersInView[item] }))
    return advancedFilters
  }
  return []
}

const getEntityCountPayload = (entityDataObj) => {
  const nonEmptyEntities = Object.keys(entityDataObj).filter(
    (entityKey) => !!entityDataObj[entityKey]
  );

  const entityPayload = {
    filters: nonEmptyEntities.map((entityKey) => ({
      operator: "IN",
      field: entityKey,
      values: entityDataObj[entityKey]?.split(","),
    })),
    projectionFields: [],
  };
  return entityPayload;
};

const getPageType = ({ clientId, campaignId, jobgroupId: jobGroupId }) => {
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

export const buildEntityCountSummaryPayload = (params) => {
  if (!params) return null
  const { accountId, subAccountId, clientId, campaignId, jobgroupId } = params
  const payload = getEntityCountPayload({ accountId, subAccountId, clientId, campaignId, jobGroupId: jobgroupId });
  const pageType = getPageType(params);
  return { payload, pageType }
}

export const searchHierarchyForPerformance = ({
  filters,
  hierarchy
}) => {
  let accountId, subAccountId, agencyId, clientId, campaignId, jobGroupId, jobGroupName;
  if (!!filters[LOOKER_FILTER_KEYS.CAMPAIGN_ID] ||
    !!filters[LOOKER_FILTER_KEYS.CLIENT_ID]
  ) {
    campaignId = filters[LOOKER_FILTER_KEYS.CAMPAIGN_ID];
    clientId = filters[LOOKER_FILTER_KEYS.CLIENT_ID];
    if (!!clientId) {
      for (let account of hierarchy) {
        const subAccounts = account.subAccounts
        for (let subAccount of subAccounts) {
          const clients = subAccount.clients;
          const client = clients.find((cl) => cl.id === clientId)
          if (!!client) {
            accountId = account.id;
            subAccountId = subAccount.id
            agencyId = client.agencyId
            break
          }
        }
      }
    }
    if (!!campaignId) {
      for (let account of hierarchy) {
        const subAccounts = account.subAccounts
        for (let subAccount of subAccounts) {
          const clients = subAccount.clients;
          const client = clients.find((cl) => {
            const campaigns = cl.campaigns;
            return !!campaigns.find((c) => c.id === campaignId);
          });
          if (!!client) {
            clientId = client.id;
            agencyId = client.agencyId
            accountId = account.id;
            subAccountId = subAccount.id
            break
          }
        }
      }
    }
    return {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId,
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
      ...(!!campaignId && { [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId }),
    }
  } else if (!!filters[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
    jobGroupId = filters[LOOKER_FILTER_KEYS.JOB_GROUP_ID];

    for (let account of hierarchy) {
      for (let subAccount of account.subAccounts) {
        for (let client of subAccount.clients) {
          for (const campaign of client.campaigns) {
            const jobGroup = campaign.jobGroups.find(
              (group) => group.id === jobGroupId
            );
            if (jobGroup) {
              accountId = account.id;
              subAccountId = subAccount.id
              clientId = client.id;
              agencyId = client.agencyId
              campaignId = campaign.id;
              jobGroupName = jobGroup.name
              break;
            }
          }
        }
      }
    }
    return {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: accountId,
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: subAccountId,
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId,
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId,
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId,
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId,
      jobGroupName
    }
  }
}

const COMPANY_FILTER = { name: "Job Company", enabled: true, field: "jobCompany" }

const getJobFields = () => [
  ...JOB_DIMENSION_OPTIONS_HOME.flatMap((item) => item.options).map((item) => ({
    ...item,
    id: JSON.stringify(item),
    name: item.name,
    enabled: true,
    field: item.key,
  })),
];

const getAdvancedFilterOptions = (showPublisherFilter) => [
  { id: 1, name: "Campaign name", enabled: true, field: "campaignName" },
  { id: 2, name: "Job group name", enabled: true, field: "jobgroupName" },
  {
    id: 3,
    name: "Publisher name",
    enabled: showPublisherFilter,
    field: "publisherName",
  },
  {
    id: 4,
    name: "Publisher type",
    enabled: showPublisherFilter,
    field: "publisherType",
  },
];


export const buildAdvancedFilterOptions = ({
  globalFilters,
  publisherFilter,
  cifFields
}) => {
  const params = globalFilters;
  const { [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "" } = params || {};
  if (!clientId) {
    return getAdvancedFilterOptions(publisherFilter).map((item) => ({
      ...item,
      key: item.name,
      filter: item.field,
    }));
  }
  const cifs = Object.entries(cifFields || {});

  let jobFilters = [
    ...getAdvancedFilterOptions(publisherFilter).map((item) => ({
      ...item,
      key: item.name,
      filter: item.field,
    })),
    ...getJobFields().map((item) => ({
      ...item,
      key: item.name,
      filter: item.field,
      suggestionsEnabled: true,
    })),
    {
      ...COMPANY_FILTER,
      key: COMPANY_FILTER.name,
      filter: COMPANY_FILTER.field,
      suggestionsEnabled: false
    }
  ];
  if (!!cifs?.length) {
    const cif = cifs.map(([key, value]) => ({
      id: key,
      name: key,
      enabled: true,
      filter: value,
      key: key,
      suggestionsEnabled: true,
    }));
    jobFilters = [...jobFilters, ...cif];
  }
  return jobFilters;
}

