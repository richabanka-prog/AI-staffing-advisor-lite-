import { isSameDay } from "date-fns";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { FILL_PROBABILITY_LABEL_MAP, RISK_LABEL_MAP } from "../../constants";
import {
  ACTIVE_JOBS_CONFIG_MAP,
  RISKY_POSITIONS_CONFIG_MAP,
  TIME_TO_FILL_CONFIG_MAP,
  FILL_PROBABILITY_CONFIG_MAP,
  PERFORMANCE_ANALYSIS_CONFIG_MAP,
  SOURCE_PERFORMANCE_CONFIG_MAP,
  BREAKDOWN_BY_CONFIG_MAP,
  BREAKDOWN_TABLE_CONFIG_MAP,
  HIRING_FUNNEL_CONFIG_MAP,
  ACTIVE_RECRUITERS_CONFIG_MAP,
} from "./apiBuilders";

const WIDGET_LOCAL_FILTERS = {
  breakdownByDimension: "client",
  breakdownByMetric: "overall^_health",
  performanceAnalysisDimension: "client",
  sourceAndFunnelSourceType: "Sponsored",
  tableSourceType: "Sponsored"
}

export const WIDGETS_CONFIG_MAP = {
  [ACTIVE_JOBS_CONFIG_MAP.identifierKey]: ACTIVE_JOBS_CONFIG_MAP,
  [RISKY_POSITIONS_CONFIG_MAP.identifierKey]: RISKY_POSITIONS_CONFIG_MAP,
  [TIME_TO_FILL_CONFIG_MAP.identifierKey]: TIME_TO_FILL_CONFIG_MAP,
  [FILL_PROBABILITY_CONFIG_MAP.identifierKey]: FILL_PROBABILITY_CONFIG_MAP,
  [PERFORMANCE_ANALYSIS_CONFIG_MAP.identifierKey]: PERFORMANCE_ANALYSIS_CONFIG_MAP,
  [SOURCE_PERFORMANCE_CONFIG_MAP.identifierKey]: SOURCE_PERFORMANCE_CONFIG_MAP,
  [BREAKDOWN_BY_CONFIG_MAP.identifierKey]: BREAKDOWN_BY_CONFIG_MAP,
  [BREAKDOWN_TABLE_CONFIG_MAP.identifierKey]: BREAKDOWN_TABLE_CONFIG_MAP,
  [HIRING_FUNNEL_CONFIG_MAP.identifierKey]: HIRING_FUNNEL_CONFIG_MAP,
  [ACTIVE_RECRUITERS_CONFIG_MAP.identifierKey]: ACTIVE_RECRUITERS_CONFIG_MAP,
}

export const getAdvancedFilterOptions = (suggestions) => {
  if (!Object.keys(suggestions || {})?.length) return []
  return [
    {
      id: 1,
      name: "Client",
      field: "client",
      options: [...new Set(suggestions?.["client"])]?.map(item => ({ id: item, name: item, key: "client", label: item.toLowerCase() })) || []
    },
    {
      id: 2,
      name: "Cost center",
      field: "costCenter",
      options: [...new Set(suggestions?.["costCenter"])]?.map(item => ({ id: item, name: item, key: "costCenter", label: item.toLowerCase() })) || []
    },
    {
      id: 3,
      name: "Job category",
      field: "jobCategory",
      options: [...new Set(suggestions?.["jobCategory"])]?.map(item => ({ id: item, name: item, key: "jobCategory", label: item.toLowerCase() })) || []
    },
    {
      id: 4,
      name: "Job type",
      field: "jobType",
      options: [...new Set(suggestions?.["jobType"])]?.map(item => ({ id: item, name: item, key: "jobType", label: item.toLowerCase() })) || []
    },
    {
      id: 5,
      name: "Campaign",
      field: "campaign",
      options: [...new Set(suggestions?.["campaign"])]?.map(item => ({ id: item, name: item, key: "campaign", label: item.toLowerCase() })) || []
    },
    {
      id: 6,
      name: "Job group",
      field: "jobGroup",
      options: [...new Set(suggestions?.["jobGroup"])]?.map(item => ({ id: item, name: item, key: "jobGroup", label: item.toLowerCase() })) || []
    },
    {
      id: 7,
      name: "Source type",
      field: "sourceType",
      options: ["Sponsored", "Non sponsored"].map(item => ({ id: item, name: item, key: "sourceType", label: item.toLowerCase() }))
    },
    {
      id: 8,
      name: "Source name",
      field: "sourceName",
      options: [...new Set(suggestions?.["source"])]?.map(item => ({ id: item, name: item, key: "sourceName", label: item.toLowerCase() })) || []
    },
    {
      id: 9,
      name: "Region",
      field: "region",
      options: [...new Set(suggestions?.["region"])]?.map(item => ({ id: item, name: item, key: "region", label: item.toLowerCase() })) || []
    },
    {
      id: 10,
      name: "Branch",
      field: "branch",
      options: [...new Set(suggestions?.["branch"])]?.map(item => ({ id: item, name: item, key: "branch", label: item.toLowerCase() })) || []
    },
    {
      id: 11,
      name: "Recruiter",
      field: "recruiter",
      options: [...new Set(suggestions?.["recruiter"])]?.map(item => ({ id: item, name: item, key: "recruiter", label: item.toLowerCase() })) || []
    },
    {
      id: 12,
      name: "Risk level",
      field: "riskGroupLabel",
      options: Object.entries(RISK_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "riskGroupLabel", label: value.label.toLowerCase().replace("_", " ") }))
    },
    {
      id: 13,
      name: "Fill probability",
      field: "fillProbabilityLabel",
      options: Object.entries(FILL_PROBABILITY_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "fillProbabilityLabel", label: value.label.toLowerCase() }))
    },
    {
      id: 14,
      name: "Time to fill",
      field: "timeToFillLabel",
      options: [
        { value: "1 Week", label: "0-7 days" },
        { value: "2 Weeks", label: "7-15 days" },
        { value: "1 Month", label: "15-30 days" },
        { value: "2 Months", label: "30-60 days" },
        { value: "More than 2 Months", label: "More than 60 days" }
      ].map(item => ({ id: item.value, name: item.value, key: "timeToFillLabel", label: item.label.toLowerCase() }))
    },
    // {
    //   id: 15,
    //   name: "Overall health",
    //   field: "healthStatus",
    //   options: ["Excellent", "Good", "Fair", "Poor", "Critical"].map(item => ({ id: item, name: item, key: "healthStatus", label: item.toLowerCase() }))
    // },
    {
      id: 16,
      name: "Zip",
      field: "zip",
      options: [...new Set(suggestions?.["jobZip"])]?.map(item => ({ id: item, name: item, key: "zip", label: item.toLowerCase() })) || []
    },
    {
      id: 17,
      name: "City",
      field: "city",
      options: [...new Set(suggestions?.["jobCity"])]?.map(item => ({ id: item, name: item, key: "city", label: item.toLowerCase() })) || []
    },
    {
      id: 18,
      name: "State",
      field: "state",
      options: [...new Set(suggestions?.["jobState"])]?.map(item => ({ id: item, name: item, key: "state", label: item.toLowerCase() })) || []
    }
  ]
}

export const getAdvancedFilterSections = () => {
  return [
    {
      title: "Client details",
      options: [
        {
          "title": "Client",
          field: "client"
        }
      ]
    },
    {
      title: "Location",
      options: [
        {
          "title": "Cost center",
          field: "costCenter",
        },
        {
          "title": "Region",
          field: "region"
        },
        {
          "title": "Branch",
          field: "branch"
        },
        {
          "title": "State",
          field: "state"
        },
        {
          "title": "City",
          field: "city"
        },
        {
          "title": "Zip",
          field: "zip"
        }
      ]
    },
    {
      title: "Source",
      "expandable": true,
      options: [
        {
          "title": "Source type",
          field: "sourceType",
          "expandable": true,
          "expandableOptions": [
            {
              "name": "Sponsored",
              key: "sourceType",
              label: "sponsored"
            },
            {
              "name": "Non sponsored",
              key: "sourceType",
              label: "non sponsored"
            },
          ]
        },
        // {
        //   "title": "Source name",
        //   field: "sourceName",
        // },
      ]
    },
    {
      title: "Job details",
      options: [
        {
          "title": "Job type",
          field: "jobType",
        },
        {
          "title": "Job category",
          field: "jobCategory",
        },
        {
          "title": "Campaign",
          field: "campaign",
        },
        {
          "title": "Job group",
          field: "jobGroup",
        },
        {
          "title": "Recruiter",
          field: "recruiter",
        },
      ]
    },
    {
      title: "Metrics",
      options: [
        {
          "title": "Risk level",
          "expandable": true,
          field: "riskGroupLabel",
          "expandableOptions": Object.entries(RISK_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "riskGroupLabel", label: value.label.toLowerCase().replace("_", " ") }))
        },
        {
          "title": "Fill probability",
          field: "fillProbabilityLabel",
          expandable: true,
          expandableOptions: Object.entries(FILL_PROBABILITY_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "fillProbabilityLabel", label: value.label.toLowerCase() }))
        },
        {
          "title": "Time to fill",
          field: "timeToFillLabel",
          expandable: true,
          expandableOptions: ["1 Week", "2 Weeks", "1 Month", "2 Months", "More than 2 Months"].map(item => ({ id: item, name: item, key: "timeToFillLabel", label: item.toLowerCase() }))
        },
        // {
        //   "title": "Overall health",
        //   field: "healthStatus",
        //   expandable: true,
        //   expandableOptions: ["Excellent", "Good", "Fair", "Poor", "Critical"].map(item => ({ id: item, name: item, key: "healthStatus", label: item.toLowerCase() }))
        // }
      ]
    },
  ]
}

export const getLocalFilters = (campaigns) => {
  return {
    ...WIDGET_LOCAL_FILTERS,
  }
}

export const getOrderedWidgets = (widgets) => {
  const orderedWidgets = [
    ...new Set(widgets.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = widgets
        .filter(widget => widget.widgetPosition.row === row)
        .map(widget => {
          const map = Object.keys(WIDGETS_CONFIG_MAP).find(key => widget.widgetId.startsWith(key))

          return {
            ...widget,
            ...WIDGETS_CONFIG_MAP[map],
            widgetId: widget.widgetId,
          }
        })
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgets = [],
  enabled = true,
  suffix = ""
}) => {
  const payload = Object.values(widgets).map((widget) => {
    if (!enabled) {
      return {
        queryKey: null,
        payload: null,
        apiIdentifier: widget?.widgetId,
        enabled,
        suffix
      }
    }
    const { dashboardId, filterId, ...filtersWithoutDb } = filters
    const payload = widget?.buildPayload({ filters: filtersWithoutDb, advancedFilterOptions })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions, suffix })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix
    }
  })

  return payload;
}

export const buildSuggestionsPayload = ({ filters, advancedFilters }) => {
  const advFilters = advancedFilters
    ?.reduce(
      (acc, item) => ({
        ...acc,
        [item.field]: item.value,
      }),
      {}
    );
  return {
    filters: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID],
      ...advFilters
    }
  }
}

export const buildDateRangePayload = ({ filters }) => {
  return {
    filters: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID],
      [LOOKER_FILTER_KEYS.AGENCY_ID]: filters?.[LOOKER_FILTER_KEYS.AGENCY_ID],
    }
  }
}

export const getWidgetConfigBasedOnDate = (config, date) => {
  if (isSameDay(date[0], date[1])) {
    return {
      ...config,
      timelineView: true
    }
  }
  return config
}