import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { getChartHeight } from "../../../utils/helpers";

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
    title = title.replace(`$$${count}`, filters?.entity);
  }
  return title;
};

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

export const constructChartOptions = (
  jobCompensationCompareData,
  config,
  uiConfig
) => {
  return {
    chart: {
      type: "column",
      panning: true,
      zoomType: "x",
      height: getChartHeight(uiConfig?.width, config, 230, 280, 280),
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
    scrollbar: {
      enabled: true,
    },
    series: getSeries(config, jobCompensationCompareData),
  };
};
