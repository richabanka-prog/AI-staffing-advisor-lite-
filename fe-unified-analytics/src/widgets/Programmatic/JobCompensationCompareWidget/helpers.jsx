import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CHART_X_AXIS_LABEL_STYLES } from "../../../constants/AppConstants";

export const ENTITY_PLURAL = {
  Category: "categories",
  City: "cities",
  Country: "countries",
  State: "states",
  Campaign: "campaigns",
  "Job group": "job groups",
};

export const getTitle = (config, filters) => {
  let title = config.title;
  if (title.includes("$$")) {
    const count = title.charAt(title.indexOf("$$") + 2);
    title = title.replace(`$$${count}`, filters?.metric);
  }
  return title;
};

const getRangeData = (key, data) => key ? data.map((obj) => obj[key]) : [];

const getSeries = (config, data) => {
  const series = config?.dataColumns.map(({ name, key, color }) => ({
    name,
    color,
    data: getRangeData(key, data),
  }));
  return series;
};

export const constructChartOptions = ({
  data,
  config,
  filters
}) => {
  if (!data?.length || !config || !filters?.metric) return null
  return {
    chart: {
      type: "column",
      panning: true,
      zoomType: "x",
      height: config?.chartHeight || 220,
    },
    title: null,
    credits: {
      enabled: false,
    },
    subtitle: false,
    xAxis: {
      type: "category",
      categories: getRangeData(
        filters?.metric,
        data
      ),
      offset: 10,
      min: 0,
      max: Math.min(data.length - 1, 7),
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      labels: {
        style: CHART_X_AXIS_LABEL_STYLES,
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
      scrollbar: {
        enabled: true,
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
                {Math.trunc(this.percentage)}%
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
      },
    },
    legend: {
      enabled: false,
    },
    series: getSeries(config, data),
  };
};
