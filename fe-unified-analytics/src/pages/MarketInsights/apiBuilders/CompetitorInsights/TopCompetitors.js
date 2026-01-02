import TopCompetitorsWidget from "../../../../widgets/CompetitorInsights/TopCompetitors";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "category", localKey: "category" },
  { globalKey: "location", localKey: "location" },
  { globalKey: "topCompetitorsSort", localKey: "sortBy" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "competitor_insights_top_competitors"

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
    if (!!filters?.[item.globalKey]) {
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
    if (!!filters?.[item.globalKey]) {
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
    if (!!filters?.[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  return filterProps
}

export const CONFIG = {
  "showTitle": true,
  "title": "Top competitors (% Change MoM)",
  "sortSelection": true,
  "sortFilterKey": "topCompetitorsSort",
  "sortOptions": [
    {
      "key": "All",
      "display": "All"
    },
    {
      "key": "High job postings",
      "display": "High job postings"
    },
    {
      "key": "High market share",
      "display": "High market share"
    },
    {
      "key": "High salary",
      "display": "High salary"
    },
    {
      "key": "High recruitment spend",
      "display": "High recruitment spend"
    }
  ],
  "filterTargets": [
    {
      "localKey": "sort",
      "globalKey": "topCompetitorsSort",
    }
  ],
  "dateKey": "Market Share Month",
}

export const TOP_COMPETITORS_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TopCompetitorsWidget,
  downloadedFileName: "Top Competitors",
  config: CONFIG
}
