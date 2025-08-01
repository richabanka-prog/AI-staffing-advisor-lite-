import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { PRIORITY_COLOR_MAP } from "../../constants";

export const getAdvancedFilterOptions = (type, suggestions) => {
  if (!suggestions) return []
  if (type === "client") {
    return [
      {
        id: 7,
        name: "Client",
        field: "client",
        options: suggestions?.["Client"]?.map(item => ({ id: item, name: item, key: "client" })) || []
      },
      {
        id: 4,
        name: "Cost centre",
        field: "costCenter",
        options: suggestions?.["Cost Center"]?.map(item => ({ id: item, name: item, key: "costCenter" })) || []
      },
    ]
  }
  return [
    {
      id: 7,
      name: "Client",
      field: "client",
      options: suggestions?.["Client"]?.map(item => ({ id: item, name: item, key: "client" })) || []
    },
    {
      id: 4,
      name: "Priority",
      field: "priority",
      options: Object.keys(PRIORITY_COLOR_MAP).map(item => ({ id: item, name: item, key: "priority" })) || []
    },
  ]
};

export const buildInsightsPayload = ({ filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return {
    queryKey: ["insights-and-recommendations", filterMap],
    payload: {
      filters: filterMap,
    },
    enabled: true,
  }
}

export const filterInsights = ({ insights, advancedFilters, selectedView, selectedTab, sortOnPriority }) => {
  let results = [...insights]

  results = results.filter(insight => insight.Category === selectedView.key)

  advancedFilters.forEach(filter => {
    results = results.filter(insight => insight[filter.field] === filter.value)
  })

  if (selectedTab !== "All") {
    results = results.filter(insight => JSON.parse(insight.Tags).includes(selectedTab))
  }

  if (sortOnPriority) {
    results = results.sort((a, b) => {
      return PRIORITY_COLOR_MAP[a.Priority].order - PRIORITY_COLOR_MAP[b.Priority].order
    })
  }

  return results
}

export const buildSuggestionsPayload = ({ filters }) => {
  return {
    filters: {
      [LOOKER_FILTER_KEYS.ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID],
      [LOOKER_FILTER_KEYS.CLIENT_ID]: filters?.[LOOKER_FILTER_KEYS.CLIENT_ID]
    }
  }
}