import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { BudgetCapLegend, PredictedSpendLegend, PredictedSpendLegendContainer, SpendLegend } from "./styles";

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  getFormattedDate,
  formatNumberThousandSeparated,
  getCurrencyKey,
  getCurrencySign,
  formatUAData,
} from "../../../utils/helpers";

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

export const getLegends = (filter) => {
  if (!filter) return LEGENDS

  return LEGENDS.map((item, index) => {
    if (index === 0) return { ...item, title: filter.display }
    if (index === 1) return ({ ...item, title: `Predicted ${filter.display}` })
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

export const getBudgetCap = (spendTrendData, config) => {
  if (!spendTrendData?.length) return 0;
  const budgetCap =
    spendTrendData[0]?.[config.budgetTargetKey]?.[config.budgetValueKey];
  return budgetCap;
};

export const getMaxValue = (spendTrendData, config) => {
  if (!spendTrendData || spendTrendData.length === 0) {
    return 0;
  }

  const valuesList = spendTrendData.map(
    (spendTrendDataObj) =>
      spendTrendDataObj[config.metricTargetKey][config.metricValueKey]
  );
  const maxValue = Math.max(...valuesList);
  return maxValue;
};

export const constructChart = (data, config, extremes, filter) => {
  const currSpend = getCurrentSpendData(data, config, filter);
  const projSpend = getProjectedSpendData(data, config, filter);

  if (isDataNull(currSpend, "y") && isDataNull(projSpend, "y")) {
    return null;
  }

  const currencyKey = getCurrencyKey(data);
  const currencySign = getCurrencySign(data);
  const budgetCap = getBudgetCap(data, config);

  return {
    chart: {
      height: 260,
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
        const formattedDate = getFormattedDate(this.x);
        const label = (() => {
          if (!!filter) {
            return projSpend?.[0]?.x === this.x ? filter.display : this.series.name
          }
          return projSpend?.[0]?.x === this.x ? "Spend" : this.series.name
        })()
        const formattedSpend = (() => {
          return formatUAData({
            value: this.y,
            currency: currencyKey,
            column: filter?.display || "Spend",
            minDecimalNo: 2,
            maxDecimalNo: 2,
            type: "standard"
          })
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
          const d = new Date(this.value);
          const day = d.getUTCDate();
          const month = d.toLocaleDateString("en-US", {
            month: "short",
            timeZone: "UTC",
          });
          return `${day} ${month}`;
        },
      },
      minPadding: 0,
      maxPadding: 0,
      tickLength: 0,
    },
    yAxis: {
      title: {
        text: `${!!filter ? filter.display : "Spend"} ${((filter?.display === "Spend" || filter?.display === "CPA") || !filter) ? `(${currencySign})` : ""}`,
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
            color: "#656565",
            value: Number(budgetCap),
            width: 2,
          },
        ]
        : null,
      plotBands: !!config?.shouldDisplayBudget
        ? [
          {
            color: "rgba(210, 214, 220, 0.3)",
            from: !!budgetCap ? budgetCap : Number.MAX_SAFE_INTEGER,
            to: Number.MAX_SAFE_INTEGER,
            zIndex: 4,
            label: {
              text: !!budgetCap
                ? "Max Budget " +
                formatNumberThousandSeparated(
                  budgetCap,
                  currencyKey,
                  "compact"
                )
                : "",
              align: "left",
              style: {
                color: "#252F3F",
                fontWeight: "500",
                fontSize: "0.8rem",
                lineHeight: "1rem",
                marginLeft: "0.5rem",
              },
            },
          }]
        : null,
      minPadding: 0,
      maxPadding: 0,
      startOnTick: true,
      endOnTick: true,
    },
    series: [
      {
        name: `${!!filter ? filter.display : "Spend"}`,
        type: "areaspline",
        color: "#6D78D8",
        marker: {
          enabled: !!data && data.length === 1,
        },
        showInLegend: false,
        data: currSpend,
      },
      {
        name: `Predicted ${!!filter ? filter.display : "Spend"}`,
        type: "areaspline",
        dashStyle: "Dash",
        color: "#78C4D8",
        marker: {
          enabled: !!data && data.length === 1,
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
