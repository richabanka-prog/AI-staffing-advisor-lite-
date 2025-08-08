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
} from "./apiBuilders";

const WIDGET_LOCAL_FILTERS = {
  breakdownByDimension: "client",
  breakdownByMetric: "overall^_health",
  performanceAnalysisDimension: "client",
  sourcePerformanceType: "Sponsored",
  hiringFunnelSourceType: "Sponsored",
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
}

export const getAdvancedFilterOptions = (suggestions) => {
  if (!suggestions) return []
  return [
    {
      id: 7,
      name: "Client",
      field: "client",
      options: suggestions?.["Client"]?.map(item => ({ id: item, name: item, key: "client", label: item.toLowerCase() })) || []
    },
    {
      id: 4,
      name: "Cost center",
      field: "costCenter",
      options: suggestions?.["Cost Center"]?.map(item => ({ id: item, name: item, key: "costCenter", label: item.toLowerCase() })) || []
    },
    {
      id: 14,
      name: "Job category",
      field: "jobCategory",
      options: suggestions?.["Job Category"]?.map(item => ({ id: item, name: item, key: "jobCategory", label: item.toLowerCase() })) || []
    },
    {
      id: 1,
      name: "Job type",
      field: "jobType",
      options: suggestions?.["Job Type"]?.map(item => ({ id: item, name: item, key: "jobType", label: item.toLowerCase() })) || []
    },
    {
      id: 13,
      name: "Campaign",
      field: "campaign",
      options: suggestions?.["Campaign"]?.map(item => ({ id: item, name: item, key: "campaign", label: item.toLowerCase() })) || []
    },
    {
      id: 16,
      name: "Job group",
      field: "jobGroup",
      options: suggestions?.["Job Group"]?.map(item => ({ id: item, name: item, key: "jobGroup", label: item.toLowerCase() })) || []
    },
    {
      id: 9,
      name: "Source type",
      field: "sourceType",
      options: ["Sponsored", "Non sponsored"].map(item => ({ id: item, name: item, key: "sourceType", label: item.toLowerCase() }))
    },
    {
      id: 2,
      name: "Source name",
      field: "sourceName",
      options: suggestions?.["Source"]?.map(item => ({ id: item, name: item, key: "sourceName", label: item.toLowerCase() })) || []
    },
    {
      id: 3,
      name: "Region",
      field: "region",
      options: suggestions?.["Region"]?.map(item => ({ id: item, name: item, key: "region", label: item.toLowerCase() })) || []
    },
    {
      id: 5,
      name: "Branch",
      field: "branch",
      options: suggestions?.["Branch"]?.map(item => ({ id: item, name: item, key: "branch", label: item.toLowerCase() })) || []
    },
    {
      id: 8,
      name: "Recruiter",
      field: "recruiter",
      options: suggestions?.["Recruiter"]?.map(item => ({ id: item, name: item, key: "recruiter", label: item.toLowerCase() })) || []
    },
    {
      id: 10,
      name: "Risk level",
      field: "riskGroupLabel",
      options: Object.entries(RISK_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "riskGroupLabel", label: value.label.toLowerCase().replace("_", " ") }))
    },
    {
      id: 11,
      name: "Fill probability",
      field: "fillProbabilityLabel",
      options: Object.entries(FILL_PROBABILITY_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "fillProbabilityLabel", label: value.label.toLowerCase() }))
    },
    {
      id: 12,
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
    {
      id: 15,
      name: "Overall health",
      field: "healthStatus",
      options: ["Excellent", "Good", "Fair", "Poor", "Critical"].map(item => ({ id: item, name: item, key: "healthStatus", label: item.toLowerCase() }))
    },
    {
      id: 6,
      name: "Zip",
      field: "zip",
      options: suggestions?.["Job Zip"]?.map(item => ({ id: item, name: item, key: "zip", label: item.toLowerCase() })) || []
    },
    {
      id: 13,
      name: "City",
      field: "city",
      options: suggestions?.["Job City"]?.map(item => ({ id: item, name: item, key: "city", label: item.toLowerCase() })) || []
    },
    {
      id: 14,
      name: "State",
      field: "state",
      options: suggestions?.["Job State"]?.map(item => ({ id: item, name: item, key: "state", label: item.toLowerCase() })) || []
    }
  ]
}

export const getAdvancedFilterSections = (suggestions) => {
  const advancedFilterOptions = getAdvancedFilterOptions(suggestions)
  return [
    {
      title: "Client details",
      options: [
        {
          "title": "Client",
          "id": "client",
          field: "client"
        }
      ]
    },
    {
      title: "Location",
      options: [
        {
          "title": "Cost center",
          "id": "cost_center",
          field: "costCenter",
        },
        {
          "title": "Region",
          "id": "region",
          field: "region"
        },
        {
          "title": "Branch",
          "id": "branch",
          field: "branch"
        },
        {
          "title": "State",
          "id": "state",
          field: "state"
        },
        {
          "title": "City",
          "id": "city",
          field: "city"
        },
        {
          "title": "Zip",
          "id": "zip",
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
          "id": "source_type",
          field: "sourceType",
          "expandable": true,
          "expandableOptions": [
            {
              "name": "Sponsored",
              "id": "sponsored",
              key: "sourceType",
              label: "sponsored"
            },
            {
              "name": "Non sponsored",
              "id": "Non sponsored",
              key: "sourceType",
              label: "non sponsored"
            },
          ]
        },
        {
          "title": "Source name",
          "id": "source_name",
          field: "sourceName",
        },
      ]
    },
    {
      title: "Job details",
      options: [
        {
          "title": "Job type",
          "id": "job_type",
          field: "jobType",
        },
        {
          "title": "Job category",
          "id": "job_category",
          field: "jobCategory",
        },
        {
          "title": "Campaign",
          "id": "campaign",
          field: "campaign",
        },
        {
          "title": "Job group",
          "id": "job_group",
          field: "jobGroup",
        },
        {
          "title": "Recruiter",
          "id": "recruiter",
          field: "recruiter",
        },
      ]
    },
    {
      title: "Metrics",
      options: [
        {
          "title": "Risk level",
          "id": "risk_level",
          "expandable": true,
          field: "riskGroupLabel",
          "expandableOptions": Object.entries(RISK_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "riskGroupLabel", label: value.label.toLowerCase().replace("_", " ") }))
        },
        {
          "title": "Fill probability",
          "id": "fill_probability",
          field: "fillProbabilityLabel",
          expandable: true,
          expandableOptions: Object.entries(FILL_PROBABILITY_LABEL_MAP).map(([key, value]) => ({ id: key, name: key, key: "fillProbabilityLabel", label: value.label.toLowerCase() }))
        },
        {
          "title": "Time to fill",
          "id": "time_to_fill",
          field: "timeToFillLabel",
          expandable: true,
          expandableOptions: ["1 Week", "2 Weeks", "1 Month", "2 Months", "More than 2 Months"].map(item => ({ id: item, name: item, key: "timeToFillLabel", label: item.toLowerCase() }))
        },
        {
          "title": "Overall health",
          "id": "overall_health",
          field: "healthStatus",
          expandable: true,
          expandableOptions: ["Excellent", "Good", "Fair", "Poor", "Critical"].map(item => ({ id: item, name: item, key: "healthStatus", label: item.toLowerCase() }))
        }
      ]
    },
  ]
}

export const getLocalFilters = (campaigns) => {
  return {
    ...WIDGET_LOCAL_FILTERS,
  }
}

// export const getAdvancedFilterOptions = (campaigns) => {
//   if (!campaigns?.length) return []
//   const options = campaigns.map((item) => ({
//     id: item.key,
//     name: item.value,
//     enabled: true,
//     field: item.key,
//     key: item.key,
//     filter: item.key,
//   }))
//   return options
// }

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

export const buildSuggestionsPayload = ({ filters }) => {
  return {
    filters: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID]
    }
  }
}