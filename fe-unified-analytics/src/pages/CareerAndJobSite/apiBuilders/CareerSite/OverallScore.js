import HorizontalBreakupChartWidget from "../../../widgets/common/HorizontalBreakupChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_overall_score"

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
  "title": "Overall score",
  "recordPosition": "last",
  "labelTargetKey": "engagement_conversion_scores.overall_score_label",
  "labelValueKey": "value",
  "scoreTargetKey": "engagement_conversion_scores.overall_score",
  "scoreValueKey": "value",
  "colors": [
    "#E74B4B",
    "#ED8C8C",
    "#FFCC69",
    "#D3D57C",
    "#4FAD53"
  ],
  "textColors": [
    "#4EAA52",
    "#B6B837",
    "#E2A736",
    "#E55757",
    "#D55555"
  ],
  "legends": [
    "0",
    "100"
  ],
  "scale": [
    15,
    15,
    40,
    15,
    15
  ],
  "scoreMap": [
    15,
    30,
    70,
    85,
    100
  ]
}

export const OVERALL_SCORE_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: HorizontalBreakupChartWidget,
  downloadedFileName: "Overall Score",
  config: CONFIG
}