import TableWidget from "../../../../widgets/common/TableWidget";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "job_site_most_searched"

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
  "title": "Campaign breakdown",
  "sortSelection": true,
  "sortFilterKey": "crm_engagement_rate.sort_by",
  "columns": [
    {
      "title": "Campaign",
      "key": "Campaign",
    },
    {
      "title": "Campaign type",
      "key": "Campaign type",
    },
    {
      "title": "Delivery rate",
      "key": "Delivery Rate",
    },
    {
      "title": "Open rate",
      "key": "Open Rate",
    },
    {
      "title": "Click rate",
      "key": "Click Rate",
    },
    {
      "title": "Audience",
      "key": "Audience",
      "type": "number"
    },
    {
      "title": "Delivery",
      "key": "Delivered",
      "type": "number"
    },
    {
      "title": "Unique opens",
      "key": "Unique Opens",
      "type": "number"
    }
  ],
}

export const MOST_SEARCHED_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TableWidget,
  downloadedFileName: "Most Searched",
  config: CONFIG
}