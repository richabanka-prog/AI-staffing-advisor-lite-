import OverviewWidget from "../../../widgets/common/OverviewWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "overviewUseOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "overview"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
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
  advancedFilterOptions
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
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

const CONFIG = {
  "showTitle": true,
  "title": "Overview",
  "parseDiffFromPrevious": true,
  "metrics": [
    {
      "title": "Spend",
      "key": "Spend",
      "diffKey": "Spend Diff"
    },
    {
      "title": "CPC",
      "key": "CPC",
      "diffKey": "CPC Diff",
      diffType: "reverse"
    },
    {
      "title": "CPA",
      "key": "CPA",
      "diffKey": "CPA Diff",
      diffType: "reverse"
    },
    {
      "title": "CPH",
      "key": "CPH",
      "diffKey": "CPH Diff",
      diffType: "reverse"
    }
  ]
}

export const OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: OverviewWidget,
  downloadedFileName: "Overview",
  config: CONFIG
}
