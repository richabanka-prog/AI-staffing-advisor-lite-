import StatListWithIconWidget from "../../../widgets/common/StatListWithIconWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_quality"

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

const qualityConfig = {
  "showTitle": true,
  "title": "Quality",
  "titleAtTop": true,
  "singleRecord": true,
  "recordPosition": "last",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": true,
  "descriptionDefaultText": "No change from previous period",
  "dataConfig": [
    {
      "title": "Candidate satisfaction score",
      "valueKey": "Candidate satisfaction score",
      "descriptionKey": "Avg Rating Diff",
      "icon": "thumbUpDark",
      "additionalInfoKey": "Candidates",
      "type": "number",
      "diffType": "percentage",
      "maxValue": 5
    },
    {
      "title": "Resolution rate",
      "valueKey": "Resolution Rate", 
      "descriptionKey": "Resolution Rate Diff",
      "icon": "win",
      "type": "percentage",
      "diffType": "percentage",
      "infoText": "Percentage of conversations where the chatbot successfully helped candidates complete an application, schedule an interview, or get answers."
    },
    {
      "title": "Questions answered",
      "valueKey": "Questions Answered",
      "descriptionKey": "Questions Answered Diff",
      "icon": "CRM__relevant",
      "type": "number",
      "diffType": "percentage"
    },
    {
      "title": "Average response time",
      "valueKey": "Avg Response Time (sec)",
      "descriptionKey": "Avg Response Time Diff",
      "icon": "postingDuration",
      "type": "seconds",
      "diffType": "percentage"
    }
  ],
  "orientation": "vertical",
  "secondsDecimalPlaces": 2,
  "tooltipStyle": {
    backgroundColor: "#FFF",
    arrowColor: "#FFF",
    color: "#718096"
  }
}

export const QUALITY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWithIconWidget,
  downloadedFileName: "Quality",
  config: qualityConfig
}
