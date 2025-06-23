import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";
import { InnerText, SubInnerText } from "./styles";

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
      value: dataToParse[item.metricKey],
      color: colors[index],
    }));
  }

  if (
    (!!filter &&
      !!Object.keys(filter)?.length &&
      !!config?.isTriggerLocalFilterRequired) ||
    !filter
  ) {
    return data.map((item, index) => ({
      name: item?.[config?.labelKey],
      value: item?.[config?.metricKey],
      color: config?.colors?.[index],
    }));
  }

  if(!!filter && config?.metricKey === "dynamic") {
    const dynamicFilter = filter?.[config?.metricValueFilter];
    return data.map((item, index) => ({
      name: item?.[config?.labelKey],
      value: item?.[dynamicFilter?.metricKey],
      color: config?.colors?.[index],
    }));
  }

  return data.map((item, index) => ({
    name: item?.[config?.labelKey],
    value: item?.[config?.metricKey],
    color: config?.colors?.[index],
  }));
};

export const formatData = (data, currencyKey, config, filter) => {
  if (filter?.type === "currency") {
    return formatNumberThousandSeparated(data, currencyKey, "compact");
  }
  if (filter?.type === "percentage") {
    return `${formatNumberThousandSeparatedWithoutCurrency(data)}%`
  }
  return data;
}

export const getSubtitle = (filter) => {
  return `Total ${filter?.label}`
}

export const getLegendValueAndPercentage = (data, legend, config, filter) => {
  const legendData = data.find(item => item?.[config?.labelKey] === legend.label);
  const legendValue = legendData?.[filter?.metricKey];
  const legendPercentage = legendData?.[filter?.percentageKey];
  return `${legendValue} (${formatNumberThousandSeparatedWithoutCurrency(legendPercentage)}%)`
}

export const constructChartDataAndLegends = (data, currencyKey, config, uiConfig, filter) => {
  if (!data?.length) return null;

  const total = data.reduce((acc, item) => acc + item.value, 0)

  return {
    options: {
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
          {formatData(total, currencyKey, config, filter)}
          <br />
          <SubInnerText>{getSubtitle(filter)}</SubInnerText>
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
              title={this.key}
              label={filter?.display}
              value={formatData(this.y, currencyKey, config)}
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
    },
    legends: data.map((item) => ({
      color: item.color,
      label: item.name,
    })),
  };
};