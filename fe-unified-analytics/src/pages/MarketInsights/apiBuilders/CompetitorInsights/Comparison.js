import CompetitorTrendWidget from "../../../../widgets/CompetitorInsights/CompetitorTrend";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "competitor_insights_trend"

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
  "showTitle": false,
  "filterTargets": [
    {
      "name": "tab",
      "target": "trend_view.trend_view",
      "value": "value",
      "updateKey": "trend_view.trend_view"
    }
  ],
  "recruitmentSpend": {
    "title": "Recruitment Spend",
    "xAxisKey": "Company",
    "yAxisKey": "Metric",
    "dateKey": "Month",
    "yAxisType": "currency",
    "colors": [
      "#525DC2",
      "#649EF5",
      "#59CEE0",
      "#ED8C8C",
      "#A7A7A7"
    ],
    "chartHeight": {
      "comparison": 300,
      "trend": 300
    },
    "chartHeightMobile": {
      "comparison": 300,
      "trend": 300
    }
  },
  "marketShare": {
    "showTitle": false,
    "xAxisTargetKey": "trend_view.client_name",
    "xAxisValueKey": "value",
    "yAxisTargetKey": "trend_view.metric",
    "yAxisValueKey": "value",
    "yAxisTitle": "Market share",
    "dateTargetKey": "trend_view.month",
    "dateValueKey": "value",
    "yAxisType": "percentage",
    "showDataLabels": false,
    "showEntryForEmptyValues": true,
    "emptyValueTooltipText": "No data available",
    "colors": [
      "#525DC2",
      "#7CE0F0",
      "#82B2F9",
      "#7681E8",
      "#649EF5"
    ],
    "chartHeight": {
      "comparison": 350,
      "trend": 300
    },
    "chartHeightMobile": {
      "comparison": 300,
      "trend": 300
    }
  },
  "salary": {
    "title": "Salary",
    "xAxisTargetKey": "trend_view.client_name",
    "xAxisValueKey": "value",
    "yAxisTargetKey": "trend_view.metric",
    "yAxisValueKey": "value",
    "dateTargetKey": "trend_view.month",
    "dateValueKey": "value",
    "yAxisValueType": "currency",
    "colors": [
      "#525DC2",
      "#649EF5",
      "#59CEE0",
      "#ED8C8C",
      "#A7A7A7"
    ],
    "chartHeight": {
      "comparison": 350,
      "trend": 300
    },
    "chartHeightMobile": {
      "comparison": 350,
      "trend": 350
    }
  }
}

export const COMPETITOR_TREND_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: CompetitorTrendWidget,
  downloadedFileName: "Competitor Trend",
  config: CONFIG
}
