import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../../../utils/helpers";
import { InnerText, SubInnerText, Text, TextContainer, Title, TooltipContainer } from "./styles";

const isDataEmpty = ({ data, filter }) => {
  if (!data?.length || !filter) return true;
  return data?.every((item) => !item[filter?.key]);
};

export const formatData = (data, currencyKey, filter, type = "standard") => {
  if (filter?.type === "currency") {
    return formatNumberThousandSeparated(data, currencyKey, type);
  }
  if (filter?.type === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(data)}%`;
  }
  return formatNumberThousandSeparatedWithoutCurrency(data, type);
};

export const getLegends = ({ data, config }) => {
  if (!data?.length || !config) return [];

  const currencyKey = getCurrencyKey(data);
  const colors = config.colors;
  const total = data.reduce((acc, item) => acc + item[config?.valueKey], 0);

  return data.map((item, index) => {
    const value = item[config?.valueKey];
    const percentage = formatNumberThousandSeparatedWithoutCurrency(
      (value / total) * 100
    );
    const formattedValue = formatData(value, currencyKey, config, "compact");
    return {
      color: colors[index % colors.length],
      label: `${item[config?.columnKey]} - ${formattedValue} (${percentage}%)`,
    };
  });
};

export const constructChart = ({ data, config }) => {
  if (!data?.length || !config) return null;

  const colors = config.colors;

  const total = data.reduce((acc, item) => acc + item[config?.valueKey], 0);

  return {
    chart: {
      type: "pie",
      height: 240,
      width: 280,
    },
    title: {
      text: null,
    },
    subtitle: {
      useHTML: true,
      text: renderToStaticMarkup(
        <InnerText>
          {formatNumberThousandSeparatedWithoutCurrency(total, "compact")}
          <br />
          <SubInnerText>{`Total ${config?.title}`}</SubInnerText>
        </InnerText>
      ),
      floating: true,
      verticalAlign: "middle",
      y: 10,
      style: {
        width: "200px",
        wordWrap: "break-word",
        overflowWrap: "break-word",
      },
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
            value={formatNumberThousandSeparatedWithoutCurrency(this.y, "compact")}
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
          name: item[config?.columnKey],
          y: item[config?.valueKey],
          color: colors[index % colors.length],
        })),
      },
    ],
  };

};
