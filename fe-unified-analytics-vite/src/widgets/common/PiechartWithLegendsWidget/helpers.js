import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";

export const parseOptions = (optionsStr, config) => {
  const DEFAULT_OPTION = config.defaultOption
  try {
    const optionsArr = JSON.parse(optionsStr)
    if (!optionsArr || !optionsArr?.length === 0) return [DEFAULT_OPTION]
    return [
      DEFAULT_OPTION,
      ...optionsArr
        .filter(item => !!Object.values(item)[0])
        .map(item => ({
          display: Object.values(item)[0],
          key: Object.values(item)[0]
        }))
    ]
  } catch (e) {
    return [DEFAULT_OPTION]
  }
}

const parseScore = (data, config) => {
  if (config?.scoreType === "percentage") {
    const value = data[config.scoreTargetKey][config.scoreValueKey] * 100
    return `${formatNumberThousandSeparatedWithoutCurrency(value, "standard", 0, 0)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(data[config.scoreTargetKey][config.scoreValueKey], "standard", 0, 0)
}

const parseChartValues = (data, config) => {
  if (config?.scoreType === "percentage") {
    return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey]).toFixed(2) * 100)
  }
  return parseFloat(Number(data[config.scoreTargetKey][config.scoreValueKey],).toFixed(2))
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

export const parseData = (data, config, filter) => {
  if (!data?.length || !config) return null;

  const colors = config?.colors || [];

  if (!!config.dataMap?.length) {
    const dataToParse = data?.[0];

    if (!dataToParse) {
      return null;
    }

    return config.dataMap.map((item, index) => ({
      name: item.label,
      value: dataToParse[item.dataTargetKey][item.dataValueKey],
      color: colors[index % colors.length],
    }));
  }

  if (
    (!!filter &&
      !!Object.keys(filter)?.length &&
      !!config?.isTriggerLocalFilterRequired) ||
    !filter
  ) {
    return data
      .filter(item => !!item?.[config?.labelTargetKey]?.[config?.labelValueKey])
      .map((item, index) => ({
        name: item?.[config?.labelTargetKey]?.[config?.labelValueKey],
        value: item?.[config?.valueTargetKey]?.[config?.valueValueKey],
        color: colors[index % colors.length],
      }));
  }

  return data
    .filter(item => !!item?.[config?.labelTargetKey]?.[config?.labelValueKey])
    .map((item, index) => ({
      name: item?.[config?.labelTargetKey]?.[config?.labelValueKey],
      value: item?.[filter?.targetKey]?.[filter?.valueKey],
      color: colors[index % colors.length],
    }));
};

export const constructChartDataAndLegends = (data, uiConfig, config) => {
  if (!data?.length) return null;

  return {
    options: {
      chart: {
        type: "pie",
        height: getChartHeight(uiConfig?.width, config, 180, 200, 200),
        width: getChartHeight(uiConfig?.width, config, 180, 200, 200)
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
    },
    legends: data.map((item) => ({
      color: item.color,
      label: item.name,
    })),
  };
};
