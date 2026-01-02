import PieChartWidget from "../../../../widgets/common/PieChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "category", localKey: "category" },
  { globalKey: "location", localKey: "location" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "market_insights_posting_duration_breakdown"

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
  "title": "Posting duration breakdown",
  colors: [
    "#4FAD53",
    "#C7E473",
    "#FFCC69",
    "#ED8C8C",
    "#E74B4B"
  ],
  dataMap: [
    {
      "label": "< 30 days",
      key: "< 30 days"
    },
    {
      "label": "30 to 90 days",
      "key": "30 - 90 days"
    },
    {
      "label": "90 to 180 days",
      "key": "90 - 180 days"
    },
    {
      "label": "180 days and above",
      "key": "180 days and above"
    }
  ],
  "orientation": "horizontal",
  "chartHeight": 200
}

export const POSTING_DURATION_BREAKDOWN_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWidget,
  downloadedFileName: "Posting Duration Breakdown",
  config: CONFIG
}
