import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  formatNumberThousandSeparated,
  getFormattedDate,
} from "../../utils/helpers";
import ChartTooltip from "../../components/common/ChartTooltip";

const colors = ["#7FC485", "#4DCFE1", "#5C6BC0", "#64B4F6", "#9FA6B2"];

export const parseSpends = (data) => {
  const publishers = Object.keys(data[0].cumulat_spend);
  const dates = data.map((d) => d["top_5_publishers.event_publisher_date"]);
  const parsedData = publishers.map((pub) => ({
    publisher: pub,
    spends: dates.map((date) => ({
      date,
      spend: data.find(
        (d) => d["top_5_publishers.event_publisher_date"].value === date.value
      ).cumulat_spend[pub].value,
    })),
  }));
  const sortedData = parsedData.sort((a, b) => {
    const aMaxSpend = a.spends[a.spends.length - 1].spend;
    const bMaxSpend = b.spends[b.spends.length - 1].spend;
    return bMaxSpend - aMaxSpend;
  });
  return sortedData.map((d, i) => ({ ...d, color: colors[i] }));
};

export const constructChartOptions = (data) => {
  return {
    chart: {
      type: "areaspline",
      height: 300,
    },
    title: {
      text: "",
    },
    legend: {
      enabled: false,
    },
    xAxis: {
      type: "datetime",
      gridLineWidth: 1,
      labels: {
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
        formatter: function () {
          const d = new Date(this.value);
          const month = d.toLocaleDateString("en-US", { month: "short" });
          return `${d.getDate()} ${month}`;
        },
      },
    },
    yAxis: {
      title: "",
      opposite: true,
    },
    tooltip: {
      shared: true,
      crosshairs: true,
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const totalSpend = this.points[0].total;
        const multiSeriesList = this.points.map((point) => ({
          label: point.series.name,
          value: formatNumberThousandSeparated(point.y),
        }));
        multiSeriesList.unshift({
          label: "Total",
          value: formatNumberThousandSeparated(totalSpend),
        });
        return renderToStaticMarkup(
          <ChartTooltip
            title={getFormattedDate(this.x)}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
    },
    credits: {
      enabled: false,
    },
    series: data.map((d) => ({
      name: d.publisher,
      color: d.color,
      data: d.spends.map((spend) => ({
        y: spend.spend,
        x: Date.parse(spend.date.value),
      })),
    })),
  };
};
