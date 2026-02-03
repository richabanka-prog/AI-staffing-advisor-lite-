import StatListWidget from "../../../widgets/common/StatListWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_quality"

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

const config = {
  "showTitle": true,
  "title": "Quality",
  "titleAtTop": true,
  "iconHeight": 24,
  "iconWidth": 24,
  parseDiffFromPrevious: true,
  prevCurrentKey: "Prev Current",
  "metrics": [
    {
      "title": "Candidate satisfaction score",
      "key": "Candidate satisfaction score",
      "diffKey": "Avg Rating Diff",
      "icon": "thumbUpDark",
      "additionalInfoKey": "Candidates",
      // "maxValue": 5
    },
    {
      "title": "Resolution rate",
      "key": "Resolution Rate",
      "diffKey": "Resolution Rate Diff",
      "icon": "win",
      "infoText": "Percentage of conversations where the chatbot successfully helped candidates complete an application, schedule an interview, or get answers."
    },
    {
      "title": "Average response time",
      "key": "Avg Response Time (sec)",
      "diffKey": "Avg Response Time Diff",
      "icon": "postingDuration",
      "type": "seconds",
    },
  ],
  "orientation": "vertical",
  // "secondsDecimalPlaces": 2,
  // "tooltipStyle": {
  //   backgroundColor: "#FFF",
  //   arrowColor: "#FFF",
  //   color: "#718096",
  //   maxWidth: "180px"
  // }
}

export const QUALITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWidget,
  downloadedFileName: "Quality",
  config
}
