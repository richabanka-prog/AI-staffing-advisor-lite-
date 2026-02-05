import { renderToStaticMarkup } from "react-dom/server";

import { InnerText, InnerTextContainer, SubInnerText } from "./styles";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparated, formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const parseData = ({ data, config }) => {
  if (!data?.length || !config) return null;

  if (config?.dataType === "flat") {
    const dataToMap = data[0]
    return config.metrics.map((item, index) => {
      const total = config.metrics.reduce((acc, item) => acc + dataToMap[item.key], 0)
      const percentage = total > 0 ? ((dataToMap[item.key] / total) * 100).toFixed(2) : 0
      return {
        name: item.label,
        value: dataToMap[item.key],
        color: config?.colors[index % config?.colors?.length],
        legendLabel: item?.legendLabel || item?.label,
        percentage: item?.showPercentage ? percentage : null,
      }
    });
  }

  return data.map((item, index) => ({
    name: item[config.labelKey],
    value: item[config.valueKey],
    color: config?.colors[index % config?.colors?.length],
  }));
};

export const constructChart = ({ data, config, currencyKey }) => {
  if (!data?.length || !config) return null;

  const total = data.reduce((acc, item) => acc + item.value, 0)

  const chartOptions = {
    chart: {
      type: "pie",
      height: config?.chartHeight || 200,
      width: config?.chartWidth || 200,
    },
    title: {
      text: null,
    },
    subtitle: {
      useHTML: true,
      text: renderToStaticMarkup(
        <InnerTextContainer>
          {
            !config?.innerLabel ? (
              <InnerText>{formatNumberThousandSeparated(total, currencyKey, "compact")}</InnerText>
            ) : (
              <>
                <InnerText>{formatNumberThousandSeparatedWithoutCurrency(total, "compact")}</InnerText>
                <SubInnerText>{config?.innerLabel}</SubInnerText>
              </>
            )
          }
        </InnerTextContainer>
      ),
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
        const metric = config?.metrics?.find((item) => item.key === this.key)
        if (!metric) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.key}
              label={config?.label}
              value={formatNumberThousandSeparated(this.y, currencyKey)}
            />
          );
        }
        const value = (() => {
          if (!metric?.showPercentage) {
            return formatNumberThousandSeparatedWithoutCurrency(this.y, "standard")
          }
          return `${formatNumberThousandSeparatedWithoutCurrency(this.y, "standard")} (${(this.percentage).toFixed(2)}%)`
        })()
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
