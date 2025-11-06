import OverviewWidget from "../../../../widgets/common/OverviewWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "job_site_job_search_performance"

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
  "title": "Overview",
  "prevCurrentKey": "Prev Current",
  "parseDiffFromPrevious": false,
  "diffType": "percentage",
  "metrics": [
    {
      "title": "Total jobs",
      "metricKey": "Total Jobs",
      "icon": "jobs",
      "diffKey": "Openjobdiff",
      "showDecimal": false
    },
    {
      "title": "Hires",
      "metricKey": "Total Hires",
      "icon": "hires",
      "diffKey": "Hiresdiff",
      "showDecimal": false
    },
    {
      "title": "Average fill rate",
      "metricKey": "Fill Rate",
      "icon": "fill-rate",
      "diffKey": "Fillratediff",
      "showDecimal": false
    },
    // {
    //   "title": "CTR",
    //   "metricKey": "CTR (%)",
    //   "icon": "hires-blue",
    //   "diffKey": "CTR Diff",
    //   "showDecimal": true,
    //   "type": "percentage"
    // },
  ]
}

export const JOB_SEARCH_PERFORMANCE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: OverviewWidget,
  downloadedFileName: "Job Search Performance",
  config: CONFIG
}