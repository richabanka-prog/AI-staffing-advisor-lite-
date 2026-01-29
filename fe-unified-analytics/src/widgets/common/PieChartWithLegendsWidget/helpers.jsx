import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getChartHeight, getCurrencyKey } from "../../../utils/helpers";

/**
 * Parse data for the pie chart using new flat API format
 * @param {Array} data - Array of flat objects like { platform: "Instagram", clicks: 100, applies: 50 }
 * @param {Object} config - Config with labelKey, valueKey, colors etc.
 * @param {Object} filter - Selected filter option with key property
 * @returns {Array} Array of { name, value, color } objects for the chart
 */
export const parseData = (data, config, filter) => {
  if (!data?.length || !config) return null;

  const colors = config?.colors || [];
  const labelKey = config?.labelKey;
  const currency = getCurrencyKey(data);
  
  // Determine which value key to use based on filter selection or default
  const valueKey = filter?.key || config?.valueKey || config?.defaultValueKey;

  if (!labelKey || !valueKey) return null;

  return data
    .filter(item => !!item?.[labelKey])
    .map((item, index) => ({
      name: item[labelKey],
      value: item[valueKey] ?? 0,
      color: colors[index % colors.length],
      currency,
    }));
};

/**
 * Calculate the score/total for display
 * @param {Array} data - Parsed chart data array
 * @param {Object} config - Config object
 * @returns {Object} { value, label } for the score display
 */
export const getScore = (data, config) => {
  if (!data?.length || !config) return null;

  const scoreType = config?.scoreType || "sum";
  const scoreLabel = config?.scoreLabel || "Total";

  if (scoreType === "sum") {
    const sum = data.reduce((acc, item) => acc + (item.value || 0), 0);
    return {
      value: formatNumberThousandSeparatedWithoutCurrency(sum, "standard", 0, 0),
      label: scoreLabel
    };
  }

  if (scoreType === "percentage") {
    const sum = data.reduce((acc, item) => acc + (item.value || 0), 0);
    return {
      value: `${formatNumberThousandSeparatedWithoutCurrency(sum, "standard", 0, 0)}%`,
      label: scoreLabel
    };
  }

  // Default: return last item's value
  const lastItem = data.at(-1);
  return {
    value: formatNumberThousandSeparatedWithoutCurrency(lastItem?.value || 0, "standard", 0, 0),
    label: scoreLabel
  };
};

export const constructChartDataAndLegends = (data, selectedFilter, uiConfig, config) => {
  if (!data?.length) return null;
  const currency = data[0]?.currency;

  const chartHeight = config?.chartHeight || getChartHeight(uiConfig?.width, config, 180, 200, 200);
  const valueKey = config?.valueKey || "value";
  return {
    options: {
      chart: {
        type: "pie",
        height: chartHeight,
        width: chartHeight
      },
      title: {
        text: null,
      },
      credits: {
        enabled: false,
      },
      labels: {
        enabled: false,
      },
      tooltip: {
        useHTML: true,
        backgroundColor: "rgba(31, 31, 31, 0.9)",
        formatter: function () {
          const value = selectedFilter?.type === "percentage"
            ? `${formatNumberThousandSeparatedWithoutCurrency(this.y)}%`
            : selectedFilter?.type === "currency"
              ? formatNumberThousandSeparated(this.y, currency, "standard", 0, 0)
            : formatNumberThousandSeparatedWithoutCurrency(this.y);
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.key}
              label={selectedFilter?.display}
              value={value}
            />
          );
        },
      },
      plotOptions: {
        series: {
          dataLabels: [
            {
              enabled: false,
            },
          ],
        },
      },
      series: [
        {
          name: "Percentage",
          colorByPoint: true,
          data: data.map((item) => ({
            name: item.name,
            y: item[valueKey],
            color: item.color,
          })),
        },
      ],
    },
    legends: data.map((item) => ({
      color: item.color,
      label: item.name,
    })),
  };
};
