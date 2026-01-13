import LineChartWidget from "../../../widgets/common/LineChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" },
  { globalKey: "qualityTrend", localKey: "periodParam" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_candidate_experience_quality"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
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

const candidateExperienceQualityConfig = {
  "showTitle": true,
  "title": "Candidate experience quality",
  xAxisKey: "Period Type",
  color: "#525DC2",
  filters: [
     {
        "key": "Avg Response Time (sec)",
        "label": "Average response time",
        "type": "time"
     },
     {
        "key": "Questions Answered",
        "label": "Questions answered",
        "type": "number"
     },
     {
        "key": "Candidate satisfaction score",
        "label": "Candidate satisfaction score",
        "type": "number",
        "showMarkers": true
     },
     {
        "key": "Resolution Rate",
        "label": "Resolution rate",
        "type": "percentage"
     }
  ],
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
  "showFilters": true,
  "showDayFilters": true,
  "chartHeight": 400,
  "spacingTop": 40,
  "filterTargets": [
    {
      "globalKey": "qualityTrend",
      "localKey": "timeFilter"
    },
    {
      "globalKey": "weekStartDay",
      "localKey": "weekStartDay"
    }
  ],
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
