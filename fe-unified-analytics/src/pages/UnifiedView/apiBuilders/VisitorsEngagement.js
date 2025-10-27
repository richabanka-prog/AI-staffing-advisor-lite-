import VisitorsEngagementWidget from "../../../widgets/UnifiedView/VisitorsEngagement";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "unified_view_visitors_engagement"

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
  "scoreKeyVisitors": "Visitors",
  "scoreKeyEngagement": "Engagement Score",
  "scoreParseTypeVisitors": "sum",
  "xAxisKey": "Event Date",
  "scoreLabelVisitors": "Visitors",
  "scoreLabelEngagement": "Score",
  "colors": [
    "#4DCFE1",
    "#5C6BC0",
    "#64B4F6",
    "#4DCFE1",
    "#5C6BC0"
  ],
  "dataMap": [
    {
      "label": "Career site",
      "key": "Career Site Visit",
    },
    {
      "label": "Job site",
      "key": "Job Site Visit",
    }
  ],
  "statsConfig": [
    {
      "label": "Directly landing on career site",
      "key": "Engagement Organic",
    },
    {
      "label": "Through programmatic",
      "key": "Engagement Programmatic",
    },
    {
      "label": "Through CRM",
      "key": "Engagement Crm",
    }
  ],
  "chartHeight": 120
}

export const VISITORS_ENGAGEMENT_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: VisitorsEngagementWidget,
  downloadedFileName: "Visitors Engagement",
  config: CONFIG
}