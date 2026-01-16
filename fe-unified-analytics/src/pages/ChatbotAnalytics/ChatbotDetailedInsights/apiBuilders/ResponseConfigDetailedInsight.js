
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import LowConfidenceTableWidget from "../../../../widgets/ChatbotAnalytics/LowConfidenceTableWidget";
import LineChartWidget from "../../../../widgets/common/LineChartWidget";
import PieChartWidget from "../../../../widgets/common/PieChartWidget";
import TableWidget from "../../../../widgets/Programmatic/TableWidget";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "trendFilter", localKey: "periodParam" }
]

const PIE_CHART_WIDGET_IDENTIFIER = "chatbot_analytics_response_confidence_analysis_detailed"
const LINE_CHART_WIDGET_IDENTIFIER = "chatbot_analytics_low_confidence_response_over_time_detailed"
const TABLE_WIDGET_IDENTIFIER = "chatbot_analytics_low_confidence_questions_detailed_pre_prod"

export const buildQueryKey = ({ advancedFilterOptions = [], filters, widgetId }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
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
    // Only include trendFilter for the LineChart widget that actually needs it
    if (item.globalKey === "trendFilter" && !widgetId?.startsWith(LINE_CHART_WIDGET_IDENTIFIER)) {
      return
    }
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })
  return [widgetId, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions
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

const pieChartConfig = {
  colors: ["#F4A582", "#92C47D"],
  showTitle: false,
  totalLabel: "Total questions",
  innerSize: "70%",
  value1Key: "Questions covered",
  value2Key: "Questions uncovered",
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
  dayFilters: [
    {
       "key": "day",
       "label": "Daily"
    },
    {
       "key": "week",
       "label": "Weekly"
    },
    {
       "key": "month",
       "label": "Monthly"
    }
 ],
 showDayFilters: true,
 "filterTargets": [
    {
      "globalKey": "trendFilter",
      "localKey": "timeFilter"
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
    pieChart: PIE_CHART_WIDGET_IDENTIFIER,
    lineChart: LINE_CHART_WIDGET_IDENTIFIER,
    tableWidget: TABLE_WIDGET_IDENTIFIER,
  },
  Component: {
   pieChart: PieChartWidget,
   lineChart: LineChartWidget,
   tableWidget: LowConfidenceTableWidget,
  },
  downloadedFileName: "Knowledge base coverage analysis",
  config: {
    pieChart: pieChartConfig,
    lineChart: lineChartConfig,
    tableWidget: tableConfig,
  }
}
