import StatListWithChartWidget from "../../../widgets/Common/StatListWithChartWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "social_cost_overview"

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
   //  ...advancedFilterOptions.map((item) => item.filter),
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
   //  ...advancedFilterOptions.map((item) => item.filter),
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

export const costOverviewConfig = {
   "showTitle": true,
   "title": "Cost overview",
   "singleRecord": true,
   "recordPosition": "last",
   "descriptionSuffix": " from previous period",
   "iconHeight": 24,
   "iconWidth": 24,
   "isDiffIconRequired": true,
   "descriptionDefaultText": "No change from previous period",
   "parseDiffFromPrevious": true,
   "prevCurrentKey": "Prev Current",
   "xAxisKey": "hiring_overview.event_date",
   "dataConfig": [
       {
           "title": "Total spend",
           "metricKey": "Total Spend",
           "type": "averageDays",
           "diffType": "reverse",
           "diffKey": "Spend Diff"
       },
       {
           "title": "CPC",
           "metricKey": "CPC", 
           "type": "currency",
           "diffType": "reverse",
           "diffKey": "CPC Diff"
       },
       {
           "title": "Cost per Conversion",
           "metricKey": "Cost per Conversion",
           "type": "currency",
           "diffType": "reverse",
           "diffKey": "Cost per Conversion Diff"
       },
       {
           "title": "CPM",
           "metricKey": "CPM",
           "type": "averagePercentage",
           "diffType": "normal"
       }
   ],
   "orientation": "vertical"
}

export const COST_OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWithChartWidget,
  downloadedFileName: "Cost Overview",
  config: costOverviewConfig
}