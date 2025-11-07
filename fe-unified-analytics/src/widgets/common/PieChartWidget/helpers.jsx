import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const getOptionsFromFilters = ({ filters, filter }) => {
  const optionsString = filters?.[filter?.optionsKey] || "";
  if (!optionsString) return [];
  const parsed = JSON.parse(optionsString);
  if (!parsed || !parsed?.length) return [filter?.defaultOption];
  const options = [
    ...(filter?.defaultOption ? [filter?.defaultOption] : []),
    ...parsed.map(item => ({
      key: Object.values(item)[0],
      display: Object.values(item)[0],
    })),
  ]
  return options;
};

const parseScore = (data, config) => {
  if (config?.scoreType === "percentage") {
    const value = data[config.scoreKey] * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(data[config.scoreKey], "standard", 0, 0)
}

const parseChartValues = (data, config) => {
  if (config?.scoreType === "percentage") {
    return parseFloat(Number(data[config.scoreKey]).toFixed(2) * 100)
  }
  return parseFloat(Number(data[config.scoreKey],).toFixed(2))
}

export const getScore = (data, config) => {
  if (!data?.length || !config) return null

  if (!config?.scoreParseType) {
    const lastObj = data.at(-1)
    return {
      value: parseScore(lastObj, config),
      label: config.scoreLabel
    }
  }
  if (config?.scoreParseType === "sum") {
    const sum = data?.reduce((acc, item) => acc + parseChartValues(item, config), 0)
    return {
      value: formatNumberThousandSeparatedWithoutCurrency(sum, "standard", 0, 0),
      label: config.scoreLabel
    }
  }
}

export const parseData = ({ data, config, selection, filters }) => {
  if (!data?.length || !config) return null;

  const colors = config?.colors || [];

  if (!!config.dataMap?.length) {
    const dataToParse = data?.[0];

    if (!dataToParse) {
      return null;
    }

    return config.dataMap.map((item, index) => ({
      name: item.label,
      value: dataToParse[item.key],
      color: colors[index % colors.length],
    }));
  }

  if (!!config?.valueKey) {
    return data
      .filter(item => !!item?.[config?.labelKey])
      .map((item, index) => ({
        name: item?.[config?.labelKey],
        value: item?.[config?.valueKey],
        color: colors[index % colors.length],
      }));
  }

  return data
    .filter(item => !!item?.[config?.labelKey])
    .map((item, index) => ({
      name: item?.[config?.labelKey],
      value: item?.[selection?.metric?.key],
      color: colors[index % colors.length],
    }));
};

export const constructChart = (data, config) => {
  if (!data?.length || !config) return null;

  return {
    chart: {
      type: "pie",
      height: config?.chartHeight || 200,
      width: config?.chartWidth || 200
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
        const value = config?.valueType === "percentage" ?
          `${formatNumberThousandSeparatedWithoutCurrency(this.y)}%`
          : formatNumberThousandSeparatedWithoutCurrency(this.y)
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={value}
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
          y: item.value,
          color: item.color,
        })),
      },
    ],
  };
};
