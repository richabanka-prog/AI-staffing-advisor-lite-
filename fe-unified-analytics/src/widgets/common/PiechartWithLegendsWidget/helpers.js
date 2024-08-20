import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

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

export const parseData = (data, config, filter) => {
  if (!data?.length || !config) return null;

  const colors = config.colors;

  if (!!config.dataMap?.length) {
    const dataToParse = data?.[0];

    if (!dataToParse) {
      return null;
    }

    return config.dataMap.map((item, index) => ({
      name: item.label,
      value: dataToParse[item.dataTargetKey][item.dataValueKey],
      color: colors[index],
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
        color: config?.colors?.[index],
      }));
  }

  return data
    .filter(item => !!item?.[config?.labelTargetKey]?.[config?.labelValueKey])
    .map((item, index) => ({
      name: item?.[config?.labelTargetKey]?.[config?.labelValueKey],
      value: item?.[filter?.targetKey]?.[filter?.valueKey],
      color: config?.colors?.[index],
    }));
};

export const constructChartDataAndLegends = (data, uiConfig) => {
  if (!data?.length) return null;

  return {
    options: {
      chart: {
        type: "pie",
        height: uiConfig?.width > DEVICE_SIZES_PX.MOBILE ? 200 : 180,
        width: uiConfig?.width > DEVICE_SIZES_PX.MOBILE ? 200 : 180,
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
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.key}
              label={formatNumberThousandSeparatedWithoutCurrency(this.y)}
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
