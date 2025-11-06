import PieChartWidget from "../../../../widgets/common/PieChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "breakdownByMetric", localKey: "metric" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_top_application_sources"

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
  "title": "Breakdown by",
  labelKey: "Source",
  valueKey: "Candidates",
  filters: [
    {
      "name": "metric",
      "type": "trigger",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "updateKey": "breakdownByMetric",
      "options": [
        {
          "key": "total^_candidates",
          "display": "Total candidates"
        },
        {
          "key": "active^_candidates",
          "display": "Active candidates"
        },
        {
          "key": "relevant^_candidates",
          "display": "Relevant candidates"
        },
        {
          "key": "outreached^_candidates",
          "display": "Outreached candidates"
        }
      ],
    }
  ],
  "filterTargets": [
    {
      "globalKey": "breakdownByMetric",
      "localKey": "metric"
    },
  ],
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#85CB8B",
    "#C5E08C",
    "#EAD485",
    "#FFC296"
  ],
  orientation: "horizontal",
}

export const TOP_APPLICATION_SOURCES_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWidget,
  downloadedFileName: "Top Application Sources",
  config: CONFIG
}
