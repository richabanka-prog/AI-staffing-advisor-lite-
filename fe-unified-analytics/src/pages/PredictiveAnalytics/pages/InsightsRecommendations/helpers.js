import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants";
import { PRIORITY_COLOR_MAP } from "../../constants";
import { INSIGHTS_AND_RECOMMENDATIONS_CONFIG_MAP } from "./apiBuilders";

const priorityFilterOption = () => ({
  id: 4,
  name: "Priority",
  field: "priority",
  options: Object.keys(PRIORITY_COLOR_MAP).map((item) => ({
    id: item,
    name: item,
    key: "priority",
    label: item.toLowerCase(),
  })),
});

export const getAdvancedFilterOptions = (
  suggestions,
  insights,
  advancedFilters = [],
  selectedPersonaType = "ta_lead",
) => {
  // Recruiter: Jobs (from Entity), Priority
  if (selectedPersonaType === "recruiter") {
    if (!insights?.length) return [];
    const uniqueEntities = [...new Set(insights.map((i) => i.Entity).filter(Boolean))].sort();
    return [
      {
        id: 9,
        name: "Orders",
        field: "jobs",
        options: uniqueEntities.map((item) => ({
          id: item,
          name: item,
          key: "jobs",
          label: item.toLowerCase(),
        })),
      },
      priorityFilterOption(),
    ];
  }

  // Manager: Recruiter (from "Recruiter Name" in API), Priority, Recruiter bandwidth
  if (selectedPersonaType === "manager") {
    if (!insights?.length) return [];
    const uniqueRecruiterNames = [
      ...new Set(
        insights
          .map((i) => i["Recruiter Name"] || i.recruiter_name || i.Entity)
          .filter(Boolean),
      ),
    ].sort();
    const uniqueBandwidth = [
      ...new Set(insights.map((i) => i.recruiter_bandwidth).filter((v) => v != null && v !== "")),
    ].sort();
    return [
      {
        id: 10,
        name: "Recruiter",
        field: "recruiter",
        options: uniqueRecruiterNames.map((item) => ({
          id: item,
          name: item,
          key: "recruiter",
          label: item.toLowerCase(),
        })),
      },
      priorityFilterOption(),
      {
        id: 11,
        name: "Recruiter bandwidth",
        field: "recruiter_bandwidth",
        options: uniqueBandwidth.map((item) => ({
          id: item,
          name: item,
          key: "recruiter_bandwidth",
          label: String(item).toLowerCase(),
        })),
      },
    ];
  }

  // TA Lead: Client, Cost center, Priority (unchanged)
  if (!suggestions || !insights) return [];

  const clientFilter = advancedFilters.find((filter) => filter.field === "client");
  const costCenterFilter = advancedFilters.find((filter) => filter.field === "costCenter");

  const allClientsInInsights = (() => {
    const clients = suggestions?.["client"];
    const clientInsights = insights.filter((insight) => insight.Category === "client");
    return clients?.filter((item) => clientInsights.some((insight) => insight.Entity === item)) || [];
  })();

  const allCostCentersInInsights = (() => {
    const costCenters = suggestions?.["costCenter"];
    const costCenterInsights = insights.filter((insight) => insight.Category === "cost_center");
    return (
      costCenters?.filter((item) =>
        costCenterInsights.some((insight) => insight.Entity === item),
      ) || []
    );
  })();

  let filteredClientsInInsights = allClientsInInsights;
  if (costCenterFilter) {
    const costCenterInsight = insights.find(
      (insight) =>
        insight.Category === "cost_center" && insight.Entity === costCenterFilter.value,
    );

    if (costCenterInsight?.["Client Order Map"]) {
      const clientOrderMap = parseOrderMap(costCenterInsight["Client Order Map"]);
      const allowedClients = Object.keys(clientOrderMap);
      filteredClientsInInsights = allClientsInInsights.filter((client) =>
        allowedClients.some(
          (allowedClient) => allowedClient.toLowerCase() === client.toLowerCase(),
        ),
      );
    } else {
      filteredClientsInInsights = [];
    }
  }

  let filteredCostCentersInInsights = allCostCentersInInsights;
  if (clientFilter) {
    const clientInsight = insights.find(
      (insight) =>
        insight.Category === "client" &&
        insight.Entity.toLowerCase() === clientFilter.value.toLowerCase(),
    );

    if (clientInsight?.["Cost Center Order Map"]) {
      const costCenterOrderMap = parseOrderMap(clientInsight["Cost Center Order Map"]);
      const allowedCostCenters = Object.keys(costCenterOrderMap);
      filteredCostCentersInInsights = allCostCentersInInsights.filter((costCenter) =>
        allowedCostCenters.some(
          (allowedCostCenter) =>
            allowedCostCenter.toLowerCase() === costCenter.toLowerCase(),
        ),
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
      options: filteredClientsInInsights.map((item) => ({
        id: item,
        name: item,
        key: "client",
        label: item.toLowerCase(),
      })),
    },
    {
      id: 8,
      name: "Cost center",
      field: "costCenter",
      options: filteredCostCentersInInsights.map((item) => ({
        id: item,
        name: item,
        key: "costCenter",
        label: item.toLowerCase(),
      })),
    },
    priorityFilterOption(),
  ];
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

/**
 * Applies advancedFilters to a results array. Used for both "all" and client/costCenter views.
 * When selectedView.key === "all", client/costCenter filters keep both matching category and related other category.
 */
const applyAdvancedFilters = ({ results, insights, advancedFilters, selectedView }) => {
  let filtered = [...results];

  advancedFilters.forEach((filter) => {
    if (filter.field === "jobs") {
      filtered = filtered.filter(
        (insight) => insight.Entity === filter.value,
      );
      return;
    }

    if (filter.field === "recruiter") {
      filtered = filtered.filter(
        (insight) =>
          (insight["Recruiter Name"] || insight.recruiter_name || insight.Entity) === filter.value,
      );
      return;
    }

    if (filter.field === "recruiter_bandwidth") {
      filtered = filtered.filter(
        (insight) => insight.recruiter_bandwidth === filter.value,
      );
      return;
    }

    if (filter.field === "priority") {
      const valueLower = (filter.value || "").toLowerCase();
      filtered = filtered.filter(
        (insight) => (insight.Priority || "").toLowerCase() === valueLower,
      );
      return;
    }

    if (filter.field === "client") {
      if (selectedView.key === "client") {
        filtered = filtered.filter((insight) =>
          insight.Entity.toLowerCase() === filter.value.toLowerCase()
        );
      } else if (selectedView.key === "costCenter") {
        const relatedCostCenters = getRelatedEntities(insights, filter, selectedView);
        if (relatedCostCenters.length > 0) {
          filtered = filtered.filter((insight) =>
            relatedCostCenters.some((costCenter) =>
              costCenter.toLowerCase() === insight.Entity.toLowerCase()
            )
          );
        } else {
          filtered = [];
        }
      } else if (selectedView.key === "all") {
        const relatedCostCenters = getRelatedEntities(insights, filter, { key: "costCenter" });
        filtered = filtered.filter(
          (insight) =>
            (insight.Category === "client" &&
              insight.Entity.toLowerCase() === filter.value.toLowerCase()) ||
            (insight.Category === "cost_center" &&
              relatedCostCenters.some((cc) => cc.toLowerCase() === insight.Entity.toLowerCase()))
        );
      }
      return;
    }

    if (filter.field === "costCenter") {
      if (selectedView.key === "costCenter") {
        filtered = filtered.filter((insight) => insight.Entity === filter.value);
      } else if (selectedView.key === "client") {
        const relatedClients = getRelatedEntities(insights, filter, selectedView);
        if (relatedClients.length > 0) {
          filtered = filtered.filter((insight) =>
            relatedClients.some((client) =>
              client.toLowerCase() === insight.Entity.toLowerCase()
            )
          );
        } else {
          filtered = [];
        }
      } else if (selectedView.key === "all") {
        const relatedClients = getRelatedEntities(insights, filter, { key: "client" });
        filtered = filtered.filter(
          (insight) =>
            (insight.Category === "cost_center" && insight.Entity === filter.value) ||
            (insight.Category === "client" &&
              relatedClients.some((c) => c.toLowerCase() === insight.Entity.toLowerCase()))
        );
      }
      return;
    }

    filtered = filtered.filter((insight) => insight[filter.field] === filter.value);
  });

  return filtered;
};

export const filterInsights = ({ insights, advancedFilters, selectedView, sortOnPriority }) => {
  let results = [...insights];

  if (selectedView.key !== "all") {
    const categoryKey = selectedView.key === "client" ? "client" : "cost_center";
    results = results.filter((insight) => insight.Category === categoryKey);
  }

  results = applyAdvancedFilters({ results, insights, advancedFilters, selectedView });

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

// Widget-based data fetching helpers
export const INSIGHTS_WIDGETS_CONFIG_MAP = {
  [INSIGHTS_AND_RECOMMENDATIONS_CONFIG_MAP.identifierKey]: INSIGHTS_AND_RECOMMENDATIONS_CONFIG_MAP,
};

export const getInsightsWidget = ({ dashboards }) => {
  console.log({ dashboards })
  const insightsDashboard = dashboards || [];

  if (!insightsDashboard.length) return null;

  const widget = insightsDashboard.find((w) =>
    w.widgetId?.startsWith("predictive_analytics_insights_and_recommendation")
  );

  if (!widget) return null;

  const identifier = widget.widgetId?.replace(/_pre_prod$/, "");
  const config = INSIGHTS_WIDGETS_CONFIG_MAP[identifier];

  if (!config) return null;

  return {
    ...widget,
    ...config,
    widgetId: widget.widgetId,
  };
};

export const buildInsightsWidgetPayload = ({ filters, widget, enabled = true }) => {
  if (!widget) return {
    queryKey: null,
    payload: null,
  }

  const { dashboardId, filterId, ...filtersWithoutDb } = filters;
  const productId = PREDICTIVE_ANALYTICS_IDENTIFIERS.apiIdentifierKey
  const payload = widget.buildPayload({ filters: filtersWithoutDb });
  const queryKey = widget.buildQueryKey({ filters: filtersWithoutDb });

  return {
    queryKey,
    payload,
    apiIdentifier: widget.widgetId,
    enabled,
    productId,
  };
}