import PieChartWidget from "../../../widgets/common/PieChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "sales_demo_breakdown_by"

export const buildQueryKey = ({ advancedFilterOptions = [], filters }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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

const breakdownByConfig = {
  "showTitle": true,
  "title": "Breakdown by",
  "optionSelection": true,
  "colors": [
    "#6E79D8",
    "#7BDFEF",
    "#59CEE0",
    "#C5E08C",
    "#9FA6B2"
  ],
  "labelKey": "Publisher Category",
  "filters": [
    {
      "name": "metric",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          display: "Applies",
          key: "Applies",
        },
        {
          display: "Clicks",
          key: "Clicks",
        },
        {
          display: "Hires",
          key: "Hires",
        },
        {
          display: "Spend",
          key: "Spend",
          type: "currency",
        }
      ],
    }
  ],
  "orientation": "horizontal",
  "chartHeight": 180,
  "chartWidth": 180
}

export const BREAKDOWN_BY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWidget,
  downloadedFileName: "Breakdown by",
  config: breakdownByConfig
}
