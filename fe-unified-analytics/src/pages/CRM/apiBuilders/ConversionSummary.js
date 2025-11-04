import StatListWidget from "../../../widgets/common/StatListWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "crm_conversion_summary"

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
  "showTitle": true,
  "title": "Conversion summary",
  "titleAtTop": true,
  "orientation": "vertical",
  "descriptionSuffix": " from previous period",
  "iconHeight": 24,
  "iconWidth": 24,
  "isDiffIconRequired": true,
  "descriptionDefaultText": "No change from previous period",
  parseFromPrevCurrent: true,
  prevCurrentKey: "Prev Current",
  "metrics": [
    {
      "title": "Outreach to apply",
      "key": "Outreach to Apply",
      "icon": "CRM__outreachToApply",
      "diffKey": "Outreachtoapplydifffromlastmonth",
    },
    {
      "title": "Apply to hire",
      "key": "Apply to Hire",
      "icon": "CRM__applyToHire",
      "diffKey": "Applytohiredifffromlastmonth",
    },
    {
      "title": "Applies",
      "key": "Apply",
      "icon": "CRM__apply",
      "diffKey": "Applydifffromlastmonth",
    },
    {
      "title": "Hires",
      "key": "Hire",
      "icon": "CRM__hire",
      "diffKey": "Hiredifffromlastmont",
    }
  ]
}

export const CONVERSION_SUMMARY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatListWidget,
  downloadedFileName: "Conversion Summary",
  config: CONFIG
}