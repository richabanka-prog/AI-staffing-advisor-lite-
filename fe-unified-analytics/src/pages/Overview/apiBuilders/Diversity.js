import PieChartWidget from "../../../widgets/common/PieChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "diversity", localKey: "diversityParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "unified_view_diversity"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
}) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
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
    ...advancedFilterOptions?.map((item) => item.filter),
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
  "title": "Diversity",
  labelKey: "Diversity",
  valueKey: "Count",
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#85CB8B",
    "#C5E08C",
    "#EAD485",
    "#FFC296"
  ],
  filters: [
    {
      "name": "diversity",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "type": "trigger",
      "updateKey": "diversity",
      "options": [
        {
          "display": "Gender",
          "key": "gender"
        },
        {
          "display": "Ethnicity",
          "key": "ethnicity"
        }
      ],
    }
  ],
  "filterTargets": [
    {
      "globalKey": "diversity",
      "localKey": "diversity"
    },
  ],
  "chartHeight": 250,
  "chartWidth": 250,
}

export const DIVERSITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWidget,
  downloadedFileName: "Diversity",
  config: CONFIG
}
