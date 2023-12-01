import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

export const ENTITY_PLURAL = {
  Category: "categories",
  City: "cities",
  Country: "countries",
  State: "states",
  Campaign: "campaigns",
  "Job group": "job groups",
};

const truncateDecimals = (number, maxDecimalPlaces) =>
  parseFloat(
    number
      .toString()
      .split(".")
      .map((part, index) =>
        index === 1 ? part.substring(0, maxDecimalPlaces) : part
      )
      .join(".")
  );

const getRangeData = (key, jobCompensationCompareData) =>
  key ? jobCompensationCompareData.map((obj) => obj[key]?.value) : [];

const getSeries = (config, jobCompensationCompareData) => {
  const series = config?.dataColumns.map(({ name, key, color }) => ({
    name,
    color,
    data: getRangeData(key, jobCompensationCompareData),
  }));
  return series;
};

export const constructChartOptions = (jobCompensationCompareData, config) => {
  return {
    chart: {
      type: "column",
      panning: true,
      zoomType: "x",
      height: 280,
    },
    title: null,
    credits: {
      enabled: false,
    },
    subtitle: false,
    xAxis: {
      type: "category",
      categories: getRangeData(
        config?.dimensionKey,
        jobCompensationCompareData
      ),
      offset: 10,
      min: 0,
      max: Math.min(jobCompensationCompareData.length - 1, 7),
      labels: {
        formatter: function () {
          const maxLabelWidth = 30;
          let truncatedText = this.value;

          if (this.value.length > maxLabelWidth) {
            truncatedText = this.value.substring(0, maxLabelWidth - 3) + "...";
          }

          return (
            '<span style="display: inline-block; width: ' +
            maxLabelWidth +
            'px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">' +
            truncatedText +
            "</span>"
          );
        },
      },
    },
    yAxis: {
      min: 0,
      max: 100,
      title: {
        text: "% of Jobs",
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <div style={{ color: "white" }}>
            <span
              style={{
                color: "rgba(255, 255, 255, 0.70)",
                fontSize: "0.75rem",
                fontStyle: "normal",
                fontWeight: "400",
                lineHeight: "normal",
              }}
            >
              {this.key}
            </span>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                color: "#FFF",
                fontSize: "0.75rem",
                fontStyle: "normal",
                fontWeight: "500",
                lineHeight: "normal",
              }}
            >
              <span> {this.series.name}</span>{" "}
              <span style={{ marginLeft: "0.7rem" }}>
                {truncateDecimals(this.percentage, 2)}%
              </span>{" "}
            </div>
          </div>
        );
      },
    },
    plotOptions: {
      column: {
        stacking: "percent",
        dataLabels: {
          enabled: false,
        },
        pointWidth: 20,
        pointPadding: 100,
        minPointLength: 5,
      },
    },
    legend: {
      enabled: false,
    },
    scrollbar: {
      enabled: true,
    },
    series: getSeries(config, jobCompensationCompareData),
  };
};
