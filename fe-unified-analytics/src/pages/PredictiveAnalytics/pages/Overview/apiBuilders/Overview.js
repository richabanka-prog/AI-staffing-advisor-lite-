import StatListWidget from "../../../../../widgets/common/StatListWidget";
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
      "type": "number"
    },
    {
      "title": "Risky positions",
      "iconComponent": CPCIcon,
      "key": "Risky Positions",
      "type": "number",
      "riskyPercentKey": "Risky Percent"
    },
    {
      "title": "Active Recruiters",
      "iconComponent": FileUserIcon,
      "key": "Total Active Recruiters Latest",
      "type": "number"
    },
    {
      "title": "Avg Order per Recruiter",
      "iconComponent": ClipboardListIcon,
      "key": "Avg Orders per Recruiter",
      "type": "number"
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