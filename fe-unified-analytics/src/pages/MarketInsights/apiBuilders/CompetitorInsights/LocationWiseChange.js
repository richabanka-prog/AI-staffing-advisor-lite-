import LocationWiseChangeWidget from "../../../../widgets/CompetitorInsights/LocationWiseChangeWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "locationWiseChangesMetric", localKey: "metric" },
  { globalKey: "locationWiseChangesCompetitor", localKey: "competitor" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "competitor_insights_location_wise_changes"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions = []
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return {
    filters: filterMap,
  }
}

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || []

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  return filterProps
}

export const CONFIG = {
  "showTitle": true,
  "title": "Location wise change",
  "optionSelection": true,
  "xAxisKey": "Location",
  "yAxisKey": "Metric Diff",
  "yAxisType": "percentage",
  "tooltipKey": "Client Wise Changes",
  "showDataLabels": true,
  "filters": [
    {
      "name": "metric",
      "type": "trigger",
      "updateKey": "locationWiseChangesMetric",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "display": "% changes in job postings",
          "key": "job-postings"
        },
        {
          "display": "% changes in average salary",
          "key": "avg-salary"
        }
      ]
    },
    {
      "name": "competitor",
      "type": "trigger",
      "getOptionsFromFilters": true,
      "optionsTargetKey": "competitors",
      "updateKey": "locationWiseChangesCompetitor",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "defaultOption": {
        "display": "All competitors",
        "key": "-NULL"
      }
    }
  ],
  "filterTargets": [
    {
      "globalKey": "locationWiseChangesMetric",
      "localKey": "metric"
    },
    {
      "globalKey": "locationWiseChangesCompetitor",
      "localKey": "competitor"
    }
    // {
    //   "name": "metric",
    //   "target": "location_wise_change.location_wise_changes",
    //   "value": "value"
    // },
    // {
    //   "name": "competitors",
    //   "target": "location_wise_change.competitors",
    //   "value": "value"
    // },
    // {
    //   "name": "competitor",
    //   "target": "location_wise_change.client_name",
    //   "value": "value"
    // }
  ],
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "chartHeight": 300
}

export const LOCATION_WISE_CHANGES_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: LocationWiseChangeWidget,
  downloadedFileName: "Location Wise Changes",
  config: CONFIG
}
