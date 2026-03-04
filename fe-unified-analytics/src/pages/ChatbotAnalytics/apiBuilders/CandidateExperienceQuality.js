import LineChartWidget from "../../../widgets/common/LineChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "candidateExperienceQualityPeriod", localKey: "periodParam" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_candidate_experience_quality"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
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

const candidateExperienceQualityConfig = {
  "showTitle": true,
  "title": "Candidate experience quality",
  xAxisKey: "Period Type",
  color: "#525DC2",
  filters: [
    {
      name: "metric",
      options: [
        {
          "key": "Avg Response Time (sec)",
          "display": "Average response time",
          "type": "time"
        },
        {
          "key": "Questions Answered",
          "display": "Questions answered",
          "type": "number"
        },
        {
          "key": "Candidate satisfaction score",
          "display": "Candidate satisfaction score",
          "type": "number",
          "showMarkers": true
        },
        {
          "key": "Resolution Rate",
          "display": "Resolution rate",
          "type": "percentage"
        }
      ]
    },
    {
      name: "period",
      type: "trigger",
      updateKey: "candidateExperienceQualityPeriod",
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
      "globalKey": "candidateExperienceQualityPeriod",
      "localKey": "period"
    },
    {
      "globalKey": "weekStartDay",
      "localKey": "weekStartDay"
    }
  ],
  "chartHeight": 300,
  "spacingTop": 40,
  "secondsDecimalPlaces": 2
}

export const CANDIDATE_EXPERIENCE_QUALITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: LineChartWidget,
  downloadedFileName: "Candidate experience quality",
  config: candidateExperienceQualityConfig
}
