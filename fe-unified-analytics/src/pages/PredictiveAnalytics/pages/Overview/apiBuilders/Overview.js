import StatListWidget from "../../../../../widgets/PredictiveAnalytics/StatListWidgetPredAnalysis";
import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants";
import { 
  WorkOutlineIcon, 
  CPCIcon, 
  FileUserIcon, 
  ClipboardListIcon 
} from "../../../../../components/common/icons";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "predictive_analytics_overview"

export const buildQueryKey = ({ filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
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
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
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
  "showTitle": true,
  "title": "Performance overview",
  "iconHeight": 24,
  "iconWidth": 24,
  "metrics": [
    {
      "title": "Total active orders",
      "iconComponent": WorkOutlineIcon,
      "key": "Total Active Jobs",
      "compareKey": "Total Active Jobs Last Month",
      "type": "number",
      "diffType": "normal" // increase is good
    },
    {
      "title": "Risky positions",
      "iconComponent": CPCIcon,
      "key": "Risky Positions",
      "compareKey": "Risky Positions Last Month",
      "type": "number",
      "riskyPercentKey": "Risky Percent",
      "diffType": "reverse" // decrease is good for risky positions
    },
    {
      "title": "Active Recruiters",
      "iconComponent": FileUserIcon,
      "key": "Total Active Recruiters Latest",
      "compareKey": "Total Active Recruiters Last Month",
      "type": "number",
      "diffType": "normal" // increase is good
    },
    {
      "title": "Avg Orders per Recruiter",
      "iconComponent": ClipboardListIcon,
      "key": "Avg Orders per Recruiter",
      "type": "number"
      // No compareKey - user doesn't want change for this metric
    }
  ],
  "orientation": "vertical"
}

export const OVERVIEW_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWidget,
  downloadedFileName: "Overview",
  config: CONFIG
}