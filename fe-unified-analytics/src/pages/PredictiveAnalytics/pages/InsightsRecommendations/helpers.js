import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { PRIORITY_COLOR_MAP } from "../../constants";

export const getAdvancedFilterOptions = (type, suggestions, insights) => {
  if (!suggestions) return []
  if (type === "client") {
    const clientsInInsights = (() => {
      if (!insights) return []
      const clients = suggestions?.["Client"]
      const clientInsights = insights.filter(insight => insight.Category === "client")
      const filtered = clients
        ?.filter(item => clientInsights.some(insight => insight.Entity === item))
      return filtered
    })()
    return [
      {
        id: 7,
        name: "Client",
        field: "client",
        options: clientsInInsights?.map(item => ({ id: item, name: item, key: "client", label: item.toLowerCase() })) || []
      },
      {
        id: 4,
        name: "Priority",
        field: "priority",
        options: Object.keys(PRIORITY_COLOR_MAP).map(item => ({ id: item, name: item, key: "priority", label: item.toLowerCase() })) || []
      },
    ]
  }
  const costCentersInInsights = (() => {
    if (!insights) return []
    const costCenters = suggestions?.["Cost Center"]
    const costCenterInsights = insights.filter(insight => insight.Category === "cost_center")
    const filtered = costCenters
      ?.filter(item => costCenterInsights.some(insight => insight.Entity === item))
    return filtered
  })()
  return [
    {
      id: 7,
      name: "Cost center",
      field: "costCenter",
      options: costCentersInInsights?.map(item => ({ id: item, name: item, key: "costCenter", label: item.toLowerCase() })) || []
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


  const key = selectedView.key === "client" ? "client" : "cost_center"
  results = results.filter(insight => insight["Category"] === key)

  advancedFilters.forEach(filter => {
    results = results.filter(insight => {
      if (filter.field === "priority") {
        return insight.Priority === filter.value
      }
      if (filter.field === "client") {
        return insight.Entity === filter.value
      }
      if (filter.field === "costCenter") {
        return insight.Entity === filter.value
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