import OverviewWidget from "../../../widgets/common/OverviewWidget";
import { GLOBAL_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "chatbot_analytics_engagement_overview"

export const buildQueryKey = ({ advancedFilterOptions = [], filters }) => {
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
  advancedFilterOptions = []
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
  showTitle: true,
  title: "Engagement overview",
  prevCurrentKey: "Prev Current",
  parseDiffFromPrevious: false,
  metrics: [
    {
      title: "Total conversations",
      key: "Total Conversations",
      diffKey: "Total Conversations Diff",
      icon: "message",
    },
    {
      title: "Applies",
      key: "Applies",
      icon: "cpc",
      diffKey: "Applies Diff",
      descriptionKey: "Percent of CS Applies",
      descriptionSuffix: "of total career site applies",
    },
    {
      title: "Average interaction time",
      key: "Average Interaction Time (sec)",
      icon: "clock-blue",
      diffKey: "Avg Interaction Time Diff",
      diffType: "reverse"
    },
    {
      title: "Time to complete application",
      key: "Time to complete (sec)",
      icon: "late",
      diffKey: "Time to Complete Diff",
      diffType: "reverse"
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
  config
}