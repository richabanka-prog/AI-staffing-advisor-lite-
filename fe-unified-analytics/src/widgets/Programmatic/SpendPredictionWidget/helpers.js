import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { endOfWeek, format, startOfWeek, getWeek } from "date-fns";

import { BudgetCapLegend, PredictedSpendLegend, PredictedSpendLegendContainer, SpendLegend } from "./styles";

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  getFormattedDate,
  formatNumberThousandSeparated,
  getCurrencyKey,
  getCurrencySign,
  formatUAData,
  getChartHeight,
} from "../../../utils/helpers";
import { parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

const LEGENDS = [
  {
    title: "Spend",
    element: <SpendLegend />,
  },
  {
    title: "Predicted spend",
    element: (
      <PredictedSpendLegendContainer>
        <PredictedSpendLegend />
        <PredictedSpendLegend />
      </PredictedSpendLegendContainer>
    ),
  },
  {
    title: "Budget cap",
    element: <BudgetCapLegend />,
  },
];

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

const formatDate = (timestamp, filter) => {
  let formatted = ""

  const date = new Date(timestamp);
  const day = date.getUTCDate();
  const month = date.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  });
  const year = date.getUTCFullYear();
  formatted = `${day} ${month}, ${year}`;
  if (!filter) {
    return formatted
  }
  switch (filter.display) {
    case "Daily":
      return formatted
    case "Weekly": {
      const weekNo = getWeek(new Date(timestamp))
      const weekRange = `${format(startOfWeek(new Date(timestamp)), "d MMM")} - ${format(endOfWeek(new Date(timestamp)), "d MMM")}`
      return `Week ${weekNo} \n ${weekRange}`
    }
    case "Monthly":
      return new Date(timestamp).toLocaleString("default", {
        month: "short",
        timeZone: "UTC",
      })
  }
};

export const getLegends = (filter) => {
  if (!filter) return LEGENDS

  return LEGENDS.map((item, index) => {
    if (index === 0) return { ...item, title: filter.display }
    if (index === 1) return ({ ...item, title: `Predicted ${filter.display}` })
    if (index === 2) return ({ ...item, title: filter.goalText })
    return item
  })

}

const isDataNull = (data, key) => {
  return data.every((item) => item[key] === null || item[key] === 0);
};

const getYaxisMaxValue = (extremeValues, budgetCap) =>
  !!extremeValues?.max ? extremeValues?.max * 1.2 : budgetCap * 1.2;

const getCurrentSpendData = (spendTrendData, config, filter) => {
  if (!spendTrendData?.length || !config) return [];
  if (!!config?.optionSelection && !filter) return [];

  const currentData = [];
  const targetKey = !!config?.optionSelection ? filter.targetKey : config.metricTargetKey
  const valueKey = !!config?.optionSelection ? filter.valueKey : config.metricValueKey

  for (let i = 0; i < spendTrendData.length; i++) {
    if (
      spendTrendData[i][config.identifierTargetKey]?.[
      config.identifierValueKey
      ] !== 0
    ) {
      break;
    }
    currentData.push({
      x: Date.parse(
        spendTrendData[i]?.[config.dateTargetKey]?.[config.dateValueKey]
      ),
      y: spendTrendData[i]?.[targetKey]?.[valueKey],
    });
  }
  return currentData;
};

const getProjectedSpendData = (spendTrendData, config, filter) => {
  if (!spendTrendData?.length || !config) return [];
  if (!!config?.optionSelection && !filter) return [];

  const projectedData = [];
  const targetKey = !!config?.optionSelection ? filter.targetKey : config.metricTargetKey
  const valueKey = !!config?.optionSelection ? filter.valueKey : config.metricValueKey
  const lastIndex = spendTrendData.findIndex(
    (item) =>
      item[config.identifierTargetKey]?.[config.identifierValueKey] !== 0
  );

  if (lastIndex === -1) {
    return projectedData;
  }
  for (let i = lastIndex - 1; i < spendTrendData.length; i++) {
    projectedData.push({
      x: Date.parse(
        spendTrendData[i]?.[config.dateTargetKey]?.[config.dateValueKey]
      ),
      y: spendTrendData[i]?.[targetKey]?.[valueKey],
    });
  }
  return projectedData;
};

export const getBudgetCap = (spendTrendData, config, filter) => {
  if (!spendTrendData?.length) return 0;
  const targetKey = !!filter ? filter.goalTargetKey : config.budgetTargetKey
  const valueKey = !!filter ? filter.goalValueKey : config.budgetValueKey
  const budgetCap = spendTrendData[0]?.[targetKey]?.[valueKey];
  if (!!config?.isWeekly) {
    if (filter?.display === "CPA") return budgetCap
    return parseInt(budgetCap / 4)
  }
  return budgetCap;
};

export const getMaxValue = (spendTrendData, config, filter) => {
  if (!spendTrendData || spendTrendData.length === 0) {
    return 0;
  }

  const targetKey = !!filter ? filter.targetKey : config.metricTargetKey
  const valueKey = !!filter ? filter.valueKey : config.metricValueKey

  const valuesList = spendTrendData.map(
    (spendTrendDataObj) =>
      spendTrendDataObj[targetKey][valueKey]
  );
  const maxValue = Math.max(...valuesList);
  return maxValue;
};

const getGoalFrom = (cap, filter) => {
  if (filter?.display === "CPA") return 0
  return cap || Number.MAX_SAFE_INTEGER
}

const getGoalTo = (cap, filter) => {
  if (filter?.display === "CPA") return cap
  return Number.MAX_SAFE_INTEGER
}

const getGoalText = (filter, value, currency) => {
  if (!value) return ""
  const formatted = formatUAData({
    value,
    currency,
    column: filter?.display || "Spend",
    type: "compact",
  })?.replace("T", "K")
  if (!filter) return `Max budget ${formatted}`
  const goalText = filter?.goalText || ""
  return `${goalText}: ${formatted}`
}

const getGoalTextPosition = (filter) => {
  if (filter?.display === "CPA") return -85
  return 10
}

const getSeriesType = (filter) => {
  if (filter?.display === "CPA") return "line"
  return "areaspline"
}


export const constructChart = (data, config, extremes, filter, uiConfig, timeFilter) => {
  const currSpend = getCurrentSpendData(data, config, filter);
  const projSpend = getProjectedSpendData(data, config, filter);

  if (isDataNull(currSpend, "y") && isDataNull(projSpend, "y")) {
    return null;
  }

  const currencyKey = getCurrencyKey(data);
  const currencySign = getCurrencySign(data);
  const budgetCap = getBudgetCap(data, config, filter);

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 200, 240, 260),
      type: "area",
      events: {
        load: function () {
          this.yAxis[0].setExtremes(extremes.min, extremes.max);
        },
      },
    },
    title: {
      text: null,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = formatDate(this.x, timeFilter);
        const label = (() => {
          if (!!filter) {
            return projSpend?.[0]?.x === this.x
              ? filter.display
              : this.series.name;
          }
          return projSpend?.[0]?.x === this.x ? "Spend" : this.series.name;
        })();
        const formattedSpend = (() => {
          return formatUAData({
            value: this.y,
            currency: currencyKey,
            column: filter?.display || "Spend",
            minDecimalNo: 0,
            maxDecimalNo: 2,
            type: "standard",
          });
        })();
        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={label}
            value={formattedSpend}
          />
        );
      },
    },
    legend: {
      enabled: true,
      align: "right",
      verticalAlign: "top",
    },
    xAxis: {
      lineWidth: 1,
      lineColor: "#8D8D8D",
      gridLineWidth: 1,
      gridLineColor: "#E0E0E0",
      type: "datetime",
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
        formatter: function () {
          if (!timeFilter || timeFilter?.display === "Daily") {
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
          }
          return formatDate(this.value, timeFilter);
        },
      },
      minPadding: 0,
      maxPadding: 0,
      tickLength: 0,
    },
    yAxis: {
      title: {
        text: `${!!filter ? filter.display : "Spend"} ${filter?.display === "Spend" || filter?.display === "CPA" || !filter
          ? `(${currencySign})`
          : ""
          }`,
      },
      min: 0,
      lineWidth: 1,
      lineColor: "#8D8D8D",
      gridLineWidth: 1,
      gridLineColor: "#E0E0E0",
      max: getYaxisMaxValue(extremes, budgetCap),
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
      },
      plotLines: !!config?.shouldDisplayBudget
        ? [
          {
            color: "#E2E6F1",
            value: Number(budgetCap),
            width: 2,
          },
        ]
        : null,
      plotBands: !!config?.shouldDisplayBudget
        ? [
          {
            // color: "rgba(210, 214, 220, 0.3)",
            color: "#f6f7fb90",
            from: getGoalFrom(budgetCap, filter),
            to: getGoalTo(budgetCap, filter),
            zIndex: 1,
            label: {
              text: getGoalText(filter, budgetCap, currencyKey),
              align: "left",
              y: getGoalTextPosition(filter),
              style: {
                color: "#252F3F",
                fontWeight: "500",
                fontSize: "0.8rem",
                lineHeight: "1rem",
                marginLeft: "0.5rem",
              },
            },
          },
        ]
        : null,
      minPadding: 0,
      maxPadding: 0,
      startOnTick: true,
      endOnTick: true,
    },
    series: [
      {
        name: `${!!filter ? filter.display : "Spend"}`,
        type: getSeriesType(filter),
        color: "#6D78D8",
        marker: {
          enabled: !!data && data.length === 1,
        },
        showInLegend: false,
        data: currSpend,
      },
      {
        name: `Predicted ${!!filter ? filter.display : "Spend"}`,
        type: getSeriesType(filter),
        dashStyle: "ShortDash",
        color: "#6E78D933",
        lineColor: "#2E3B93B3",
        marker: {
          symbol: "circle",
          enabled: !!data && data.length === 1,
          fillColor: "#fff", // Set marker fill color to white (transparent background)
          lineWidth: 2, // Increase line width to create a border effect
          lineColor: "#2E3B93B3", // Set the border color to your desired background color
        },
        showInLegend: false,
        data: projSpend,
      },
    ],
    credits: {
      enabled: false,
    },
    plotOptions: {
      series: {
        lineWidth: 4,
        states: {
          inactive: {
            opacity: 1,
          },
          hover: {
            enabled: true,
            halo: {
              size: 0,
            },
          },
        },
      },
    },
  };
};
