import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { InnerText } from "./styles";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { formatNumberThousandSeparated, getChartHeight } from "../../../utils/helpers";

export const parseData = ({ data, config }) => {
  if (!data?.length || !config) return null;

  return data.map((item, index) => ({
    name: item[config.labelKey],
    value: item[config.valueKey],
    color: config?.colors[index % config?.colors?.length],
  }));
};

export const constructChart = ({ data, config, currencyKey, uiConfig }) => {
  if (!data?.length || !config) return null;

  const total = data.reduce((acc, item) => acc + item.value, 0)

  const chartOptions = {
    chart: {
      type: "pie",
      height: getChartHeight(uiConfig?.width, config, 200, 200, 200),
      width: uiConfig?.width > DEVICE_SIZES_PX.MOBILE ? 200 : 200,
    },
    title: {
      text: null,
    },
    subtitle: {
      useHTML: true,
      text: renderToStaticMarkup(<InnerText>{formatNumberThousandSeparated(total, currencyKey, "compact")}</InnerText>),
      floating: true,
      verticalAlign: "middle",
      y: 10,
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
            label={config?.label}
            value={formatNumberThousandSeparated(this.y, currencyKey)}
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
        size: "100%",
        innerSize: "70%",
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
  }

  return chartOptions
};
