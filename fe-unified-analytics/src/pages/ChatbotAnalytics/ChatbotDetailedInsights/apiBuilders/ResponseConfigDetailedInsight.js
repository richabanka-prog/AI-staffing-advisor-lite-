
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import LineChartWidget from "../../../../widgets/common/LineChartWidget";
import DonutChartWidget from "../../../../widgets/common/DonutChartWidget";
import TableWidget from "../../../../widgets/common/TableWidget";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "qualityTrend", localKey: "periodParam" }
]

const DONUT_CHART_WIDGET_IDENTIFIER = "chatbot_analytics_response_confidence_analysis_detailed"
const LINE_CHART_WIDGET_IDENTIFIER = "chatbot_analytics_low_confidence_response_over_time_detailed"
const TABLE_WIDGET_IDENTIFIER = "chatbot_analytics_low_confidence_questions_detailed"

export const buildQueryKey = ({ advancedFilterOptions = [], filters, widgetId }) => {
  if (!filters || !widgetId) return null
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (item.globalKey === "qualityTrend") {
      if (!!widgetId?.startsWith(LINE_CHART_WIDGET_IDENTIFIER)) {
        filterMap[item.localKey] = filters[item.globalKey]
      }
    } else {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })
  return [widgetId, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgetId
}) => {
  if (!filters || !widgetId) return null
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
    if (item.globalKey === "qualityTrend" && !widgetId?.startsWith(LINE_CHART_WIDGET_IDENTIFIER)) {
      return
    }
    if (filters[item.globalKey]) {
      if (item.globalKey === "qualityTrend") {
        if (!!widgetId?.startsWith(LINE_CHART_WIDGET_IDENTIFIER)) {
          filterMap[item.localKey] = filters[item.globalKey]
        }
      } else {
        filterMap[item.localKey] = filters[item.globalKey]
      }
    }
  })

  return {
    filters: filterMap,
  }
}

export const buildFilterProps = ({ filters, config }) => {
  if (!filters || !config) return null
  const filterTargets = config?.filterTargets || []

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  return filterProps
}

const donutChartConfig = {
  colors: ["#92C47D", "#F4A582"],
  showTitle: false,
  dataType: "flat",
  innerLabel: "Total questions",
  metrics: [
    {
      label: "Questions covered",
      key: "Questions covered",
      legendLabel: "Questions covered by the knowledge base",
      showPercentage: true,
    },
    {
      label: "Questions uncovered",
      key: "Questions uncovered",
      legendLabel: "Questions not covered by the knowledge base",
      showPercentage: true,
    }
  ],
  customLegends: true,
  orientation: "vertical",
}

const lineChartConfig = {
  showTitle: true,
  title: "Questions not covered by the knowledge base over time",
  xAxisKey: "Period Type",
  yAxisKey: "Questions uncovered",
  yAxisLabel: "Questions uncovered",
  color: "#6E78D9",
  strokeWidth: 2,
  filters: [
    {
      name: "period",
      type: "trigger",
      updateKey: "qualityTrend",
      optionIdKey: "key",
      optionValueKey: "display",
      options: [
        {
          "key": "day",
          "display": "Daily"
        },
        {
          "key": "week",
          "display": "Weekly"
        },
        {
          "key": "month",
          "display": "Monthly"
        }
      ]
    }
  ],
  "filterTargets": [
    {
      "globalKey": "qualityTrend",
      "localKey": "period"
    }
  ]
}

const tableConfig = {
  "showTitle": true,
  "title": "Questions not covered by the knowledge base",
  "pageSize": 5,
  "tooltipStyle": {
    "backgroundColor": "#FFF",
    "arrowColor": "#FFF",
    "color": "#718096",
    "position": "bottom"
  },
  "columns": [
    {
      "title": "Questions theme",
      "infoText": "AI-generated summary of similar questions asked by candidates.",
      "key": "Questions Theme",
      "type": "text",
      "size": 300,
    },
    {
      "title": "Category",
      "key": "Category",
      "type": "text",
      "size": 200,
    },
    {
      "title": "Sub Category",
      "key": "Sub Category",
      "type": "text",
      "size": 150,
    },
    {
      "title": "No. of times asked",
      "key": "Asked Count",
      "type": "number",
      "size": 150,
    }
  ]
}

export const RESPONSE_CONFIG_DETAILED_INSIGHT_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: {
    donutChart: DONUT_CHART_WIDGET_IDENTIFIER,
    lineChart: LINE_CHART_WIDGET_IDENTIFIER,
    tableWidget: TABLE_WIDGET_IDENTIFIER,
  },
  Component: {
    donutChart: DonutChartWidget,
    lineChart: LineChartWidget,
    tableWidget: TableWidget,
  },
  downloadedFileName: "Knowledge base coverage analysis",
  config: {
    donutChart: donutChartConfig,
    lineChart: lineChartConfig,
    tableWidget: tableConfig,
  }
}
