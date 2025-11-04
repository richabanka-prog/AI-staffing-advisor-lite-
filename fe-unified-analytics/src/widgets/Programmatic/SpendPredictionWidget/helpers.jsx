import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  BudgetCapLegend,
  PredictedSpendLegend,
  PredictedSpendLegendContainer,
  SpendLegend
} from "./styles";

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  getCurrencyKey,
  getCurrencySign,
  formatUAData,
  getChartHeight,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../../utils/helpers";
import { formatDateWithTimeFilter, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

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
    title: "Max budget",
    element: <BudgetCapLegend />,
  },
];

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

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
  const targetKey = !!config?.optionSelection ? filter.key : config.metricKey

  for (let i = 0; i < spendTrendData.length; i++) {
    if (
      spendTrendData[i][config.identifierKey] !== 0
    ) {
      break;
    }
    currentData.push({
      x: Date.parse(
        spendTrendData[i]?.[config.dateKey]
      ),
      y: spendTrendData[i]?.[targetKey],
    });
  }
  return currentData;
};

const getProjectedSpendData = (spendTrendData, config, filter) => {
  if (!spendTrendData?.length || !config) return [];
  if (!!config?.optionSelection && !filter) return [];

  const projectedData = [];
  const targetKey = !!config?.optionSelection ? filter.key : config.metricKey
  const lastIndex = spendTrendData.findIndex(
    (item) =>
      item[config.identifierKey] !== 0
  );

  if (lastIndex === -1) {
    return projectedData;
  }
  for (let i = lastIndex - 1; i < spendTrendData.length; i++) {
    projectedData.push({
      x: Date.parse(
        spendTrendData[i]?.[config.dateKey]
      ),
      y: spendTrendData[i]?.[targetKey],
    });
  }
  return projectedData;
};

export const getBudgetCap = (spendTrendData, config, filter) => {
  if (!spendTrendData?.length) return 0;
  const targetKey = !!filter ? filter.goalKey : config.budgetKey
  const budgetCap = spendTrendData[0]?.[targetKey];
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

  const targetKey = !!filter ? filter.key : config.metricKey

  const valuesList = spendTrendData.map(
    (spendTrendDataObj) =>
      spendTrendDataObj[targetKey]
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

const getExtremes = (data, config, selectedFilter) => {
  const budgetCap = getBudgetCap(data, config, selectedFilter);
  const maxValue = getMaxValue(data, config, selectedFilter);
  let max = maxValue * 1.2;
  const min = 0;
  if (maxValue < Number(budgetCap)) {
    max = budgetCap * 1.2;
  }
  return { min, max }
}

export const constructChart = ({
  data,
  config,
  selectedFilter,
  uiConfig,
  timeFilter,
  filters
}) => {
  const currSpend = getCurrentSpendData(data, config, selectedFilter);
  const projSpend = getProjectedSpendData(data, config, selectedFilter);

  if (isDataNull(currSpend, "y") && isDataNull(projSpend, "y")) {
    return null;
  }

  const currencyKey = getCurrencyKey(data);
  const currencySign = getCurrencySign(data);
  const budgetCap = getBudgetCap(data, config, selectedFilter);
  const { min, max } = getExtremes(data, config, selectedFilter);

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 200, 240, 280),
      type: "area",
      events: {
        load: function () {
          if (filters?.shouldDisplayBudget) {
            this.yAxis[0].setExtremes(min, max);
          }

          const spendSeries = this.series.find(
            (series) => series.name === "Predicted Spend"
          );
          const pointIndexToChange = 0;
          const newMarkerOptions = {
            fillColor: "#6D78D8",
            symbol: "circle",
          };

          if (spendSeries?.data?.length) {
            spendSeries.data[pointIndexToChange].update({
              marker: newMarkerOptions,
            });
          }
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
        const formattedDate = formatDateWithTimeFilter({ value: this.x, timeFilter });
        const label = (() => {
          if (!!selectedFilter) {
            return projSpend?.[0]?.x === this.x
              ? selectedFilter.display
              : this.series.name;
          }
          return projSpend?.[0]?.x === this.x ? "Spend" : this.series.name;
        })();
        const formattedSpend = (() => {
          return formatUAData({
            value: this.y,
            currency: currencyKey,
            column: selectedFilter?.display || "Spend",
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
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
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
        useHTML: timeFilter?.display === "Weekly",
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
          return formatDateWithTimeFilter({ value: this.value, timeFilter, returnType: "html" });
        },
      },
      minPadding: 0,
      maxPadding: 0,
      tickLength: 0,
    },
    yAxis: {
      title: {
        text: `${!!selectedFilter ? selectedFilter.display : "Spend"} ${selectedFilter?.display === "Spend" || selectedFilter?.display === "CPA" || !selectedFilter
          ? `(${currencySign})`
          : ""
          }`,
      },
      min: 0,
      lineWidth: 1,
      lineColor: "#8D8D8D",
      gridLineWidth: 1,
      gridLineColor: "#E0E0E0",
      ...(filters?.shouldDisplayBudget && {
        max: max,
      }),
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
        formatter: function () {
          const val = this.value;
          return formatNumberThousandSeparatedWithoutCurrency(val, "compact");
        },
      },
      plotLines: !!filters?.shouldDisplayBudget
        ? [
          {
            color: "#E2E6F1",
            value: Number(budgetCap),
            width: 2,
          },
        ]
        : null,
      plotBands: !!filters?.shouldDisplayBudget
        ? [
          {
            color: "#f6f7fb90",
            from: getGoalFrom(budgetCap, selectedFilter),
            to: getGoalTo(budgetCap, selectedFilter),
            zIndex: 1,
            label: {
              text: getGoalText(selectedFilter, budgetCap, currencyKey),
              align: "left",
              y: getGoalTextPosition(selectedFilter),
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
        name: `${!!selectedFilter ? selectedFilter.display : "Spend"}`,
        type: getSeriesType(selectedFilter),
        color: "#6D78D8",
        marker: {
          enabled: !!data && data.length === 1,
        },
        showInLegend: false,
        data: currSpend,
      },
      {
        name: `Predicted ${!!selectedFilter ? selectedFilter.display : "Spend"}`,
        type: getSeriesType(selectedFilter),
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
