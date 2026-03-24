import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../../components/common/ChartTooltip";
import { WidgetLabelText } from "../../../../styles";

const LEGENDS = [
  { label: "High priority", color: "#7681E8", key: "high" },
  { label: "Medium priority", color: "#ADB4F1", key: "medium" },
  { label: "Low priority", color: "#D6D9F8", key: "low" },
];

const findFilter = (filters, keys) => {
  const filter = filters?.find(
    (filter) => keys.includes(filter.key) || keys.includes(filter.field)
  );
  return filter;
};

const parseOrderMap = (orderMapString, errorContext) => {
  try {
    return JSON.parse(orderMapString);
  } catch (error) {
    console.error(`Error parsing ${errorContext}:`, error);
    return {};
  }
};

const filterByCategory = (data, category, targetValue) =>
  data.filter(
    (insight) =>
      insight.Category !== category || insight.Entity.toLowerCase() === targetValue.toLowerCase()
  );

const filterByPriority = (data, priorityValue) =>
  data.filter((insight) => insight.Priority.toLowerCase() === priorityValue.toLowerCase());

const getClientsFilteredData = (data, filters) => {
  if (!filters?.length) return data;

  let filteredData = data;
  const clientFilter = findFilter(filters, ["Client", "client"]);
  const costCenterFilter = findFilter(filters, ["Cost center", "costCenter"]);
  const priorityFilter = findFilter(filters, ["Priority", "priority"]);

  if (clientFilter) {
    filteredData = filterByCategory(filteredData, "client", clientFilter.value);
  }

  if (costCenterFilter) {
    if (!clientFilter) {
      const costCenterInsight = data.find(
        (insight) => insight.Category === "cost_center" && insight.Entity === costCenterFilter.value
      );

      if (costCenterInsight?.["Client Order Map"]) {
        const allowedClients = Object.keys(
          parseOrderMap(costCenterInsight["Client Order Map"], "Client Order Map")
        );
        filteredData = filteredData.filter(
          (insight) =>
            insight.Category !== "client" ||
            allowedClients.some((client) => client.toLowerCase() === insight.Entity.toLowerCase())
        );
      }
    } else {
      const clientInsight = data.find(
        (insight) =>
          insight.Category === "client" &&
          insight.Entity.toLowerCase() === clientFilter.value.toLowerCase()
      );

      if (clientInsight?.["Cost Center Order Map"]) {
        const allowedCostCenters = Object.keys(
          parseOrderMap(clientInsight["Cost Center Order Map"], "Cost Center Order Map")
        );
        const isCostCenterValid = allowedCostCenters.some(
          (costCenter) => costCenter.toLowerCase() === costCenterFilter.value.toLowerCase()
        );

        if (!isCostCenterValid) {
          filteredData = filteredData.filter((insight) => insight.Category !== "client");
        }
      }
    }
  }

  if (priorityFilter) {
    filteredData = filterByPriority(filteredData, priorityFilter.value);
  }

  return filteredData;
};

const getCostCenterFilteredData = (data, filters) => {
  if (!filters?.length) return data;

  let filteredData = data;
  const clientFilter = findFilter(filters, ["Client", "client"]);
  const costCenterFilter = findFilter(filters, ["Cost center", "costCenter"]);
  const priorityFilter = findFilter(filters, ["Priority", "priority"]);

  if (costCenterFilter) {
    filteredData = filterByCategory(filteredData, "cost_center", costCenterFilter.value);
  }

  if (clientFilter) {
    if (!costCenterFilter) {
      const clientInsight = data.find(
        (insight) =>
          insight.Category === "client" &&
          insight.Entity.toLowerCase() === clientFilter.value.toLowerCase()
      );

      if (clientInsight?.["Cost Center Order Map"]) {
        const allowedCostCenters = Object.keys(
          parseOrderMap(clientInsight["Cost Center Order Map"], "Cost Center Order Map")
        );
        filteredData = filteredData.filter(
          (insight) =>
            insight.Category !== "cost_center" ||
            allowedCostCenters.some(
              (costCenter) => costCenter.toLowerCase() === insight.Entity.toLowerCase()
            )
        );
      }
    } else {
      filteredData = filteredData.filter(
        (insight) =>
          insight.Category !== "cost_center" ||
          insight.Entity.toLowerCase() === costCenterFilter.value.toLowerCase()
      );
    }
  }

  if (priorityFilter) {
    filteredData = filterByPriority(filteredData, priorityFilter.value);
  }

  return filteredData;
};

const getFilteredLegends = (filters) => {
  const hasPriorityFilter =
    filters && filters.some((filter) => filter.key === "Priority" || filter.field === "priority");

  if (hasPriorityFilter) {
    const priorityFilter = filters.find(
      (filter) => filter.key === "Priority" || filter.field === "priority"
    );
    return LEGENDS.filter(
      (legend) => legend.key.toLowerCase() === priorityFilter.value.toLowerCase()
    );
  }

  return LEGENDS;
};

export const getClientChart = (data, config, filters, onFilterChange) => {
  if (!data?.length || !config) return null;

  const filteredData = getClientsFilteredData(data, filters);
  const categories = [
    ...new Set(
      filteredData
        .filter((insight) => insight.Category === "client")
        .map((insight) => insight.Entity)
    ),
  ];

  const filteredLegends = getFilteredLegends(filters);

  const sortedCategories = [...categories].sort((a, b) => {
    const aScore = filteredData
      .filter((insight) => insight.Entity === a)
      .reduce((acc, insight) => acc + parseFloat(insight["Priority score"] || 0), 0);
    const bScore = filteredData
      .filter((insight) => insight.Entity === b)
      .reduce((acc, insight) => acc + parseFloat(insight["Priority score"] || 0), 0);
    if (aScore === bScore) {
      const aLength = filteredData.filter((insight) => insight.Entity === a).length;
      const bLength = filteredData.filter((insight) => insight.Entity === b).length;
      return bLength - aLength;
    }
    return bScore - aScore;
  });

  if (!sortedCategories?.length) return null;

  const chart = {
    chart: {
      type: "bar",
      height: 300,
      scrollablePlotArea: {
        minHeight: sortedCategories?.length * 30,
        opacity: 1,
      },
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip title={this.x} label={this.series.name} value={`${this.y}`} />
        );
      },
    },
    yAxis: {
      title: {
        enabled: false,
      },
      min: 0,
      zIndex: 1,
      gridLineWidth: 0,
      allowDecimals: false,
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: sortedCategories,
      gridLineWidth: 0,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText>{this.value.toLocaleLowerCase()}</WidgetLabelText>
          );
        },
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
      bar: {
        borderRadius: "6px",
        pointWidth: 20,
        cursor: "pointer",
        states: {
          inactive: {
            enabled: false,
          },
        },
        events: {
          click: (e) => {
            onFilterChange({
              [config.clientFilterKey]: e.point.category,
              [config.priorityFilterKey]: e.point.series.name.split(" ")[0].toLowerCase(),
            });
          },
        },
      },
    },
    series: filteredLegends.reverse().map((legend) => ({
      name: legend.label,
      data: sortedCategories.map(
        (category) =>
          filteredData.filter(
            (insight) => insight.Entity === category && insight.Priority === legend.key
          ).length
      ),
      color: legend.color,
    })),
  };

  return chart;
};

export const getCostCenterChart = (data, config, filters, onFilterChange) => {
  if (!data?.length || !config) return null;

  const filteredData = getCostCenterFilteredData(data, filters);
  const categories = [
    ...new Set(
      filteredData
        .filter((insight) => insight.Category === "cost_center")
        .map((insight) => insight.Entity)
    ),
  ];

  const filteredLegends = getFilteredLegends(filters);

  const sortedCategories = [...categories].sort((a, b) => {
    const aScore = filteredData
      .filter((insight) => insight.Entity === a)
      .reduce((acc, insight) => acc + parseFloat(insight["Priority score"] || 0), 0);
    const bScore = filteredData
      .filter((insight) => insight.Entity === b)
      .reduce((acc, insight) => acc + parseFloat(insight["Priority score"] || 0), 0);
    if (aScore === bScore) {
      const aLength = filteredData.filter((insight) => insight.Entity === a).length;
      const bLength = filteredData.filter((insight) => insight.Entity === b).length;
      return bLength - aLength;
    }
    return bScore - aScore;
  });
  if (!sortedCategories?.length) return null;

  const chart = {
    chart: {
      type: "bar",
      height: 300,
      scrollablePlotArea: {
        minHeight: sortedCategories?.length * 30,
        opacity: 1,
      },
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip title={this.x} label={this.series.name} value={`${this.y}`} />
        );
      },
    },
    yAxis: {
      title: {
        enabled: false,
      },
      zIndex: 1,
      min: 0,
      lineWidth: 0,
      gridLineWidth: 0,
      allowDecimals: false,
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: sortedCategories,
      gridLineWidth: 0,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText>{this.value.toLocaleLowerCase()}</WidgetLabelText>
          );
        },
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
      bar: {
        borderRadius: "6px",
        pointWidth: 20,
        cursor: "pointer",
        states: {
          inactive: {
            enabled: false,
          },
        },
        events: {
          click: (e) => {
            onFilterChange({
              [config.costCenterFilterKey]: e.point.category,
              [config.priorityFilterKey]: e.point.series.name.split(" ")[0].toLowerCase(),
            });
          },
        },
      },
    },
    series: filteredLegends.map((legend) => ({
      name: legend.label,
      data: sortedCategories.map(
        (category) =>
          filteredData.filter(
            (insight) => insight.Entity === category && insight.Priority === legend.key
          ).length
      ),
      color: legend.color,
    })),
  };
  return chart;
};
