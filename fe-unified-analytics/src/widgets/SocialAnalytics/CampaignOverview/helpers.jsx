import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getChartHeight, getCurrencyKey } from "../../../utils/helpers";
import { InnerText, SubInnerText } from "./styles";

const isDataEmpty = ({ data, filter }) => {
  if (!data?.length || !filter) return true;
  return data?.every(item => !item[filter?.key])
}

export const formatData = (data, currencyKey, filter, type = "standard") => {
  if (filter?.type === "currency") {
    return formatNumberThousandSeparated(data, currencyKey, type);
  }
  if (filter?.type === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(data)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(data, type);
}

export const getLegends = ({ data, config, column, metric }) => {
  if (!data?.length || !config || !column || !metric) return [];

  const currencyKey = getCurrencyKey(data)
  const colors = config.colors;
  const total = data.reduce((acc, item) => acc + item[metric?.key], 0)

  return data.map((item, index) => {
    const value = item[metric?.key]
    const percentage = formatNumberThousandSeparatedWithoutCurrency((value / total) * 100)
    const formattedValue = formatData(value, currencyKey, metric, "compact")
    return {
      color: colors[index % colors.length],
      label: `${item[column?.value]} - ${formattedValue} (${percentage}%)`,
    }
  });
}

export const constructChart = ({
  data,
  config,
  uiConfig,
  column,
  metric
}) => {
  if (!data?.length || !config || !column || !metric) return null;

  const isEmpty = isDataEmpty({ data, filter: metric })
  if (isEmpty) return null;

  const currencyKey = getCurrencyKey(data)
  const colors = config.colors;

  const total = data.reduce((acc, item) => acc + item[metric?.key], 0)

  return {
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
      text: renderToStaticMarkup(
        <InnerText>
          {formatData(total, currencyKey, metric, "compact")}
          <br />
          <SubInnerText>{`Total ${metric?.label}`}</SubInnerText>
        </InnerText>),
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
            title={column?.value}
            label={this.key}
            value={formatData(this.y, currencyKey, metric)}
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
        data: data.map((item, index) => ({
          name: item[column?.value],
          y: item[metric?.key],
          color: colors[index % colors.length],
        })),
      },
    ],
  }
};