import OverviewWidget from "../../../widgets/common/OverviewWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_engagement_overview"

export const buildQueryKey = ({ advancedFilterOptions = [], filters }) => {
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
  advancedFilterOptions = []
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

const engagementOverviewConfig = {
  showTitle: true,
  title: "Engagement overview",
  prevCurrentKey: "Prev Current",
  parseDiffFromPrevious: false,
  diffType: "normal",
  metrics: [
    {
      title: "Total conversations",
      metricKey: "Total Conversations",
      icon: "message",
      diffKey: "Total Conversations Diff",
      showDecimal: false,
      showDiffIcon: true,
      isNormalDiff: true,
      diffType: "percentage"
    },
    {
      title: "Applies",
      metricKey: "Applies",
      icon: "cpc",
      diffKey: "Applies Diff",
      showDecimal: false,
      showDiffIcon: true,
      isNormalDiff: false,
      diffType: "percentage",
      subMetricKey: "Percent of CS Applies",
      subMetricSuffix: "of total career site applies",
      subMetricType: "percentage"
    },
    {
     title: "Average interaction time",
     metricKey: "Average Interaction Time (sec)",
     icon: "clock-blue",
     diffKey: "Avg Interaction Time Diff",
     showDecimal: false,
     showDiffIcon: true,
     isNormalDiff: false,
     diffType: "percentage"
    },
    {
     title: "Time to complete application",
     metricKey: "Time to complete (sec)",
     icon: "late",
     diffKey: "Time to Complete Diff",
     showDecimal: false,
     showDiffIcon: true,
     isNormalDiff: false,
     diffType: "percentage"
    }
  ],
};

export const ENGAGEMENT_OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: OverviewWidget,
  downloadedFileName: "Engagement overview",
  config: engagementOverviewConfig
}