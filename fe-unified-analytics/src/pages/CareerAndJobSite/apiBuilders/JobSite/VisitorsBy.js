import ColumnChartWidget from "../../../../widgets/common/ColumnChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "job_site_new_visitors_by"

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
  "title": "Engagement metrics",
  "optionSelection": true,
  "xAxisTargetKey": "career_site_events.event_date",
  "xAxisValueKey": "value",
  "xAxisKeyType": "date",
  "options": [
    {
      "targetKey": "career_site_events.average_session_duration",
      "valueKey": "value",
      "display": "Average session duration",
      "type": "time"
    },
    {
      "targetKey": "career_site_events.session_per_user",
      "valueKey": "value",
      "display": "Average engaged sessions per user"
    },
    {
      "targetKey": "career_site_events.session_duration_per_user",
      "valueKey": "value",
      "display": "Average engagement time",
      "type": "time"
    },
    {
      "targetKey": "bounce_rate.bounce_rate",
      "valueKey": "value",
      "display": "Average bounce rate",
      "type": "percentage"
    }
  ]
}

export const VISITORS_BY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: ColumnChartWidget,
  downloadedFileName: "Visitors By search engine keywords",
  config: CONFIG
}