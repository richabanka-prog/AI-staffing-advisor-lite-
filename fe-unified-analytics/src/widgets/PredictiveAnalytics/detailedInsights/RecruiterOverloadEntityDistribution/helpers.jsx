import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { InnerText, InnerTextLabel } from "./styles";

import ChartTooltip from "../../../../components/common/ChartTooltip";

const COLORS = ["#525DC2", "#59CEE0", "#649EF5"];

export const constructChart = ({ data, config }) => {
  if (!data || !config) return null;

  const total = JSON.parse(data["Order Ids"]).length;

  const innerText = (
    <InnerText>
      <InnerTextLabel>Total orders:</InnerTextLabel>
      {total.toLocaleString()}
    </InnerText>
  );

  const key = data?.Category === "client" ? "Cost Center Order Map" : "Client Order Map";
  const entityMap = JSON.parse(data[key]);

  const series = [
    {
      name: config?.title,
      data: Object.entries(entityMap).map(([key, value], index) => ({
        name: key,
        y: value,
        color: COLORS[index % COLORS.length],
      })),
    },
  ];

  const chartOptions = {
    chart: {
      type: "pie",
      height: 200,
      width: 200,
    },
    title: {
      text: null,
    },
    subtitle: {
      useHTML: true,
      text: renderToStaticMarkup(innerText),
      floating: true,
      verticalAlign: "middle",
      y: 10,
    },
    credits: {
      enabled: false,
    },
    labels: {
      // enabled: false,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            // title={this.key}
            label={this.key}
            value={this.y.toLocaleString()}
          />
        );
      },
    },
    plotOptions: {
      series: {
        dataLabels: [
          {
            // enabled: false,
          },
        ],
        size: "100%",
        innerSize: "70%",
      },
    },
    series,
  };

  return chartOptions;
};
