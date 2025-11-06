import TimeDistributionWidget from "../../../../widgets/common/TimeDistributionWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_time_distribution"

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
  "title": "Time distribution",
  "optionSelection": true,
  "viewMore": false,
  "timeSlotTargetKey": "career_site_events.time_split",
  "timeSlotValueKey": "value",
  "showUTCInfo": true,
  "options": [
    {
      "targetKey": "visitors_info.unique_visitors",
      "valueKey": "value",
      "display": "Unique visitors"
    },
    {
      "targetKey": "visitors_info.total_visitors",
      "valueKey": "value",
      "display": "Total visitors"
    },
    {
      "targetKey": "visitors_info.new_visitors",
      "valueKey": "value",
      "display": "New visitors"
    },
    {
      "targetKey": "visitors_info.returning_visitors",
      "valueKey": "value",
      "display": "Returning visitors"
    }
  ]
}

export const TIME_DISTRIBUTION_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TimeDistributionWidget,
  downloadedFileName: "Time Distribution",
  config: CONFIG
}
