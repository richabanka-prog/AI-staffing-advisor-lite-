import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getCurrencyKey,
} from "../../../../utils/helpers";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";

export const TABS = [
  { title: "Sponsored", key: "Sponsored" },
  { title: "Non sponsored", key: "Non sponsored" },
];

const LINE_CHART_COLOR = "#82B2F9";

export const parseMetrics = ({ data, config, metric, type }) => {
  const currencyKey = getCurrencyKey(data);
  if (!data?.length || !config || !metric) return [];
  if (type === TABS[0].title) {
    return [
      {
        name: metric.label,
        value: formatPredictiveMetrics({
          value: data.reduce((acc, item) => acc + parseFloat(item[metric.key]), 0) / data.length,
          column: metric.display,
        }),
      },
      {
        name: "Clicks",
        value: data
          .reduce((acc, item) => acc + parseFloat(item[config.clicksKey]), 0)
          .toLocaleString(),
      },
      {
        name: "Applies",
        value: data
          .reduce((acc, item) => acc + parseFloat(item[config.appliesKey]), 0)
          .toLocaleString(),
      },
      {
        name: "Spend",
        value: formatUAData({
          value: data.reduce((acc, item) => acc + parseFloat(item[config.spendKey]), 0),
          currency: currencyKey,
          column: "Spend",
          type: "standard",
        }),
      },
    ];
  }
  return [
    {
      name: metric.label,
      value: formatPredictiveMetrics({
        value: data.reduce((acc, item) => acc + parseFloat(item[metric.key]), 0) / data.length,
        column: metric.display,
      }),
    },
  ];
};

export const constructChart = ({ data, config, metric, type }) => {
  if (!data?.length || !config || !metric) return null;
  const currencyKey = getCurrencyKey(data);

  const categories = [...new Set(data.map((item) => item[config.sourceKey]))].filter(Boolean);

  const series = [
    {
      type: "column",
      name: metric.display,
      data: categories.map(
        (category) => data.find((item) => item[config.sourceKey] === category)?.[metric.key] || 0
      ),
    },
  ];

  if (type === TABS[0].title) {
    series.push({
      name: "Spend",
      type: "spline",
      color: LINE_CHART_COLOR,
      yAxis: 1,
      data: categories.map(
        (category) =>
          data.find((item) => item[config.sourceKey] === category)?.[config.spendKey] || 0
      ),
    });
  }

  const chartOptions = {
    chart: {
      height: 280,
      backgroundColor: "transparent",
      scrollablePlotArea: {
        minWidth: data.length * 50,
        scrollPositionX: 0,
      },
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      labels: {
        style: {
          fontSize: "12px",
          color: "#777777",
        },
      },
      // labels: {
      //   useHTML: true,
      //   formatter: function () {
      //     return renderToStaticMarkup(
      //       <WidgetLabelText>
      //         {this.value.toLocaleLowerCase()}
      //       </WidgetLabelText>
      //     )
      //   }
      // }
    },
    yAxis: [
      {
        title: {
          text: `${metric.display} (${metric.suffix})`,
        },
        gridLineWidth: 0.5,
        gridLineColor: "#E0E0E0",
        gridLineDashStyle: "ShortDash",
        labels: {
          formatter: function () {
            return formatPredictiveMetrics({ value: this.value, column: metric.display }).replace(
              "%",
              ""
            );
          },
        },
      },
      ...(type === TABS[0].title
        ? [
            {
              min: 0,
              title: {
                text: "Spend",
              },
              labels: {
                style: {
                  color: "#777777",
                },
                formatter: function () {
                  const val = this.value;
                  return formatNumberThousandSeparatedWithoutCurrency(val, "compact", 0, 0);
                },
              },
              opposite: true,
            },
          ]
        : []),
    ],
    plotOptions: {
      column: {
        borderRadius: 5,
        pointWidth: 16,
        color: "#6E78D9",
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const [metricPoint, spendPoint] = this.points;
        if (!spendPoint) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.key}
              label={metricPoint.series.name}
              value={formatPredictiveMetrics({
                value: metricPoint.y,
                column: metricPoint.series.name,
              })}
            />
          );
        }
        const metricValue = metricPoint.y;
        const spendValue = spendPoint.y;
        const metricLabel = metricPoint.series.name;
        const spendLabel = spendPoint.series.name;

        const multiSeriesList = [
          {
            label: metricLabel,
            value: formatPredictiveMetrics({ value: metricValue, column: metricLabel }),
          },
          {
            label: spendLabel,
            value: formatUAData({
              column: spendLabel,
              value: spendValue,
              currency: currencyKey,
              type: "standard",
            }),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip title={this.key} multiSeriesList={multiSeriesList} />
        );
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      enabled: false,
    },
  };

  return chartOptions;
};

export const constructLegends = ({ metric }) => {
  if (!metric) return [];
  return [
    { label: metric?.display, color: "#525DC2" },
    { label: "Spend", color: "#82B2F9" },
  ];
};
