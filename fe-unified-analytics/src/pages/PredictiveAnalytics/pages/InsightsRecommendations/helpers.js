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
        options: suggestions?.["Client"]?.map(item => ({ id: item, name: item, key: "client", label: item.toLowerCase() })) || []
      },
      {
        id: 4,
        name: "Priority",
        field: "priority",
        options: Object.keys(PRIORITY_COLOR_MAP).map(item => ({ id: item, name: item, key: "priority", label: item.toLowerCase() })) || []
      },
    ]
  }
  return [
    {
      id: 7,
      name: "Cost center",
      field: "costCenter",
      options: suggestions?.["Cost Center"]?.map(item => ({ id: item, name: item, key: "costCenter", label: item.toLowerCase() })) || []
    },
    {
      id: 4,
      name: "Priority",
      field: "priority",
      options: Object.keys(PRIORITY_COLOR_MAP).map(item => ({ id: item, name: item, key: "priority", label: item.toLowerCase() })) || []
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

export const filterInsights = ({ insights, advancedFilters, selectedView, sortOnPriority }) => {
  let results = [...insights]

  results = results.filter(insight => insight.Category === selectedView.key)

  advancedFilters.forEach(filter => {
    results = results.filter(insight => {
      if (filter.field === "priority") {
        return insight.Priority === filter.value
      }
      if (filter.field === "client") {
        return insight.Category === "client" && insight.Entity === filter.value
      }
      if (filter.field === "costCenter") {
        return insight.Category === "cost_center" && insight.Entity === filter.value
      }
      return insight[filter.field] === filter.value
    })
  })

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