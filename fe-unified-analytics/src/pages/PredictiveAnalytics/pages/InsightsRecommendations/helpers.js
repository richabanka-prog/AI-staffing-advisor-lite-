import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import { PRIORITY_COLOR_MAP } from "../../constants";

export const getAdvancedFilterOptions = (suggestions, insights, advancedFilters = []) => {
  if (!suggestions) return []
  if (!insights) return []

  const clientFilter = advancedFilters.find(filter => filter.field === "client");
  const costCenterFilter = advancedFilters.find(filter => filter.field === "costCenter");

  const allClientsInInsights = (() => {
    const clients = suggestions?.["client"]
    const clientInsights = insights.filter(insight => insight.Category === "client")
    return clients?.filter(item => clientInsights.some(insight => insight.Entity === item)) || []
  })();

  const allCostCentersInInsights = (() => {
    const costCenters = suggestions?.["costCenter"]
    const costCenterInsights = insights.filter(insight => insight.Category === "cost_center")
    return costCenters?.filter(item => costCenterInsights.some(insight => insight.Entity === item)) || []
  })();

  let filteredClientsInInsights = allClientsInInsights;
  if (costCenterFilter) {
    const costCenterInsight = insights.find(insight =>
      insight.Category === "cost_center" && insight.Entity === costCenterFilter.value
    );

    if (costCenterInsight?.["Client Order Map"]) {
      const clientOrderMap = parseOrderMap(costCenterInsight["Client Order Map"]);
      const allowedClients = Object.keys(clientOrderMap);
      filteredClientsInInsights = allClientsInInsights.filter(client =>
        allowedClients.some(allowedClient =>
          allowedClient.toLowerCase() === client.toLowerCase()
        )
      );
    } else {
      filteredClientsInInsights = [];
    }
  }

  let filteredCostCentersInInsights = allCostCentersInInsights;
  if (clientFilter) {
    const clientInsight = insights.find(insight =>
      insight.Category === "client" &&
      insight.Entity.toLowerCase() === clientFilter.value.toLowerCase()
    );

    if (clientInsight?.["Cost Center Order Map"]) {
      const costCenterOrderMap = parseOrderMap(clientInsight["Cost Center Order Map"]);
      const allowedCostCenters = Object.keys(costCenterOrderMap);
      filteredCostCentersInInsights = allCostCentersInInsights.filter(costCenter =>
        allowedCostCenters.some(allowedCostCenter =>
          allowedCostCenter.toLowerCase() === costCenter.toLowerCase()
        )
      );
    } else {
      filteredCostCentersInInsights = [];
    }
  }

  return [
    {
      id: 7,
      name: "Client",
      field: "client",
      options: filteredClientsInInsights.map(item => ({
        id: item,
        name: item,
        key: "client",
        label: item.toLowerCase()
      }))
    },
    {
      id: 8,
      name: "Cost center",
      field: "costCenter",
      options: filteredCostCentersInInsights.map(item => ({
        id: item,
        name: item,
        key: "costCenter",
        label: item.toLowerCase()
      }))
    },
    {
      id: 4,
      name: "Priority",
      field: "priority",
      options: Object.keys(PRIORITY_COLOR_MAP).map(item => ({
        id: item,
        name: item,
        key: "priority",
        label: item.toLowerCase()
      }))
    }
  ]
};

export const buildInsightsPayload = ({ filters, personaType, managerId, recruiterId }) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  // Add managerId for manager view
  if (personaType === "manager" && managerId) {
    filterMap.managerId = managerId;
  }

  // Add recruiterId for recruiter view
  if (personaType === "recruiter" && recruiterId) {
    filterMap.recruiterId = recruiterId;
  }

  return {
    queryKey: ["insights-and-recommendations", filterMap, personaType, managerId, recruiterId],
    payload: {
      filters: filterMap,
    },
    enabled: true,
  }
}

const parseOrderMap = (orderMapString) => {
  try {
    return JSON.parse(orderMapString);
  } catch (error) {
    console.error("Error parsing order map:", error);
    return {};
  }
};

/**
 * Returns true if the insight has at least one recommendation with immediate (Tangible) action.
 * Handles Recommendations array, actions array, or actions JSON string.
 */
export const insightHasImmediateAction = (insight) => {
  let recommendations = [];
  if (Array.isArray(insight?.Recommendations)) {
    recommendations = insight.Recommendations;
  } else if (Array.isArray(insight?.actions)) {
    recommendations = insight.actions;
  } else if (typeof insight?.actions === "string") {
    try {
      let jsonString = insight.actions;
      if (jsonString.includes('""')) {
        jsonString = jsonString.replace(/""/g, '"');
      }
      recommendations = JSON.parse(jsonString);
    } catch {
      recommendations = [];
    }
  }
  return recommendations?.some(
    (rec) =>
      rec.actionType === "Tangible" || rec.action_type === "Tangible",
  );
};

const getRelatedEntities = (insights, filter, selectedView) => {
  if (filter.field === "client" && selectedView.key === "costCenter") {
    const clientInsight = insights.find(insight =>
      insight.Category === "client" &&
      insight.Entity.toLowerCase() === filter.value.toLowerCase()
    );

    if (clientInsight?.["Cost Center Order Map"]) {
      const costCenterOrderMap = parseOrderMap(clientInsight["Cost Center Order Map"]);
      return Object.keys(costCenterOrderMap);
    }
    return [];
  }

  if (filter.field === "costCenter" && selectedView.key === "client") {
    const costCenterInsight = insights.find(insight =>
      insight.Category === "cost_center" &&
      insight.Entity === filter.value
    );

    if (costCenterInsight?.["Client Order Map"]) {
      const clientOrderMap = parseOrderMap(costCenterInsight["Client Order Map"]);
      return Object.keys(clientOrderMap);
    }
    return [];
  }

  return [];
};

export const filterInsights = ({ insights, advancedFilters, selectedView, sortOnPriority }) => {
  let results = [...insights];

  const categoryKey = selectedView.key === "client" ? "client" : "cost_center";
  results = results.filter(insight => insight.Category === categoryKey);

  advancedFilters.forEach(filter => {
    if (filter.field === "priority") {
      results = results.filter(insight => insight.Priority === filter.value);
      return;
    }

    if (filter.field === "client") {
      if (selectedView.key === "client") {
        results = results.filter(insight =>
          insight.Entity.toLowerCase() === filter.value.toLowerCase()
        );
      } else if (selectedView.key === "costCenter") {
        const relatedCostCenters = getRelatedEntities(insights, filter, selectedView);
        if (relatedCostCenters.length > 0) {
          results = results.filter(insight =>
            relatedCostCenters.some(costCenter =>
              costCenter.toLowerCase() === insight.Entity.toLowerCase()
            )
          );
        } else {
          results = [];
        }
      }
      return;
    }

    if (filter.field === "costCenter") {
      if (selectedView.key === "costCenter") {
        results = results.filter(insight => insight.Entity === filter.value);
      } else if (selectedView.key === "client") {
        const relatedClients = getRelatedEntities(insights, filter, selectedView);
        if (relatedClients.length > 0) {
          results = results.filter(insight =>
            relatedClients.some(client =>
              client.toLowerCase() === insight.Entity.toLowerCase()
            )
          );
        } else {
          results = [];
        }
      }
      return;
    }

    results = results.filter(insight => insight[filter.field] === filter.value);
  });

  if (sortOnPriority) {
    results = results.sort((a, b) => {
      return PRIORITY_COLOR_MAP[a.Priority].order - PRIORITY_COLOR_MAP[b.Priority].order;
    });
  }

  return results;
};

export const buildSuggestionsPayload = ({ filters }) => {
  return {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: filters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: filters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]
    }
  }
}