import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../utils/helpers";

const COLORS = [
  "#525DC2",
  "#747474",
  "#E8E8E8",
  "#64B4F6",
  "#7FC485",
  "#F8B788",
];

export const JOBS = "Jobs";
export const SALARY = "Salary";
export const NO_SALARY_DATA = "No salary data";
const PAYING_MORE_THAN_MARKET = "Paying more than market";
const NORMAL_RANGE = "Normal range";
const PAYING_LESS_THAN_MARKET = "Paying less than market";

const COMPENSATION_DATA_KEYS = {
  [JOBS]: "inbound_norm_jobs.count",
  [SALARY]: "inbound_norm_jobs.jobs_with_salary_data",
  [NO_SALARY_DATA]: "inbound_norm_jobs.jobs_without_salary_data",
  [PAYING_MORE_THAN_MARKET]: "inbound_norm_jobs.paying_more_than_market",
  [NORMAL_RANGE]: "inbound_norm_jobs.paying_in_range_of_market",
  [PAYING_LESS_THAN_MARKET]: "inbound_norm_jobs.paying_less_than_market",
};

export const getCompensationData = (data, key, property = "value") => {
  const compensationData = data?.[COMPENSATION_DATA_KEYS[key]]?.[property];
  return compensationData;
};

export const constructChartOptions = (data) => {
  return {
    chart: {
      type: "sankey",
      height: 300,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: null,
    },
    accessibility: {
      point: {
        valueDescriptionFormat:
          "{index}. {point.from} to {point.to}, {point.weight}.",
      },
    },
    tooltip: {
      headerFormat: null,
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      nodeFormatter: function () {
        return renderToStaticMarkup(
          <div style={{ color: "white" }}>
            {this.name}:{" "}
            {formatNumberThousandSeparatedWithoutCurrency(this.sum)}
          </div>
        );
      },
      pointFormatter: function () {
        return renderToStaticMarkup(
          <div style={{ color: "white" }}>
            {this.fromNode.name} &#8594; {this.toNode.name}:
            {formatNumberThousandSeparatedWithoutCurrency(this.weight)}
          </div>
        );
      },
    },
    xAxis: {
      labels: {
        enabled: false,
      },
    },
    yAxis: {
      labels: {
        enabled: false,
      },
    },
    plotOptions: {
      series: {
        nodePadding: 10,
        nodeHeight: 50,
        dataLabels: {
          style: {
            fontWeight: "bold",
            color: "black",
          },
        },
      },
    },
    series: [
      {
        type: "sankey",
        keys: ["from", "to", "weight"],
        minLinkWidth: 80,
        nodeWidth: 10,
        nodes: [
          {
            id: JOBS,
            color: COLORS[0],
            dataLabels: {
              enabled: true,
              nodeFormatter: function () {
                return (
                  "<div style='color: #4B5563;font-size: 10px;font-style: normal;font-weight: 400;line-height: normal'>" +
                  this.point.name +
                  "</div> <br> <div style='color: #374151;font-size: 14px;font-style: normal;font-weight: 600;line-height: normal'>" +
                  formatNumberThousandSeparatedWithoutCurrency(this.point.sum) +
                  "</div>"
                );
              },
              x: 60,
            },
          },
          {
            id: SALARY,
            color: COLORS[1],
            dataLabels: {
              enabled: true,
              nodeFormatter: function () {
                return (
                  "<div style='color: #4B5563;font-size: 10px;font-style: normal;font-weight: 400;line-height: normal'>" +
                  this.point.name +
                  "</div> <br> <div style='color: #374151;font-size: 14px;font-style: normal;font-weight: 600;line-height: normal'>" +
                  formatNumberThousandSeparatedWithoutCurrency(this.point.sum) +
                  "</div>"
                );
              },
              x: 50,
            },
          },
          {
            id: NO_SALARY_DATA,
            color: COLORS[2],
            dataLabels: {
              enabled: true,
              nodeFormatter: function () {
                return (
                  "<div style='color: #4B5563;font-size: 10px;font-style: normal;font-weight: 400;line-height: normal'>" +
                  this.point.name +
                  "</div> <br> <div style='color: #374151;font-size: 14px;font-style: normal;font-weight: 600;line-height: normal'>" +
                  formatNumberThousandSeparatedWithoutCurrency(this.point.sum) +
                  "</div>"
                );
              },
              x: 60,
            },
          },
          {
            id: PAYING_MORE_THAN_MARKET,
            color: COLORS[3],
            dataLabels: {
              enabled: true,
              nodeFormatter: function () {
                return (
                  "<div style='color: #4B5563;font-size: 10px;font-style: normal;font-weight: 400;line-height: normal'>" +
                  this.point.name +
                  "</div> <br> <div style='color: #374151;font-size: 14px;font-style: normal;font-weight: 600;line-height: normal'>" +
                  formatNumberThousandSeparatedWithoutCurrency(this.point.sum) +
                  "</div>"
                );
              },
              x: -70,
            },
          },
          {
            id: NORMAL_RANGE,
            color: COLORS[4],
            dataLabels: {
              enabled: true,
              nodeFormatter: function () {
                return (
                  "<div style='color: #4B5563;font-size: 10px;font-style: normal;font-weight: 400;line-height: normal'>" +
                  this.point.name +
                  "</div> <br> <div style='color: #374151;font-size: 14px;font-style: normal;font-weight: 600;line-height: normal'>" +
                  formatNumberThousandSeparatedWithoutCurrency(this.point.sum) +
                  "</div>"
                );
              },
              x: -96,
            },
          },
          {
            id: PAYING_LESS_THAN_MARKET,
            color: COLORS[5],
            dataLabels: {
              enabled: true,
              nodeFormatter: function () {
                return (
                  "<div style='color: #4B5563;font-size: 10px;font-style: normal;font-weight: 400;line-height: normal'>" +
                  this.point.name +
                  "</div> <br> <div style='color: #374151;font-size: 14px;font-style: normal;font-weight: 600;line-height: normal'>" +
                  formatNumberThousandSeparatedWithoutCurrency(this.point.sum) +
                  "</div>"
                );
              },
              x: -70,
            },
          },
        ],

        data: [
          {
            from: JOBS,
            to: SALARY,
            weight: getCompensationData(data, SALARY),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(95, 111, 255, 0.15)"],
                [1, "rgba(95, 182, 255, 0.15)"],
              ],
            },
          },
          {
            from: JOBS,
            to: NO_SALARY_DATA,
            weight: getCompensationData(data, NO_SALARY_DATA),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(95, 111, 255, 0.15)"],
                [1, "rgba(232, 232, 232, 0.15)"],
              ],
            },
          },
          {
            from: SALARY,
            to: PAYING_MORE_THAN_MARKET,
            weight: getCompensationData(data, PAYING_MORE_THAN_MARKET),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(116, 116, 116, 0.15)"],
                [1, "rgba(100, 180, 246, 0.15)"],
              ],
            },
          },
          {
            from: SALARY,
            to: NORMAL_RANGE,
            weight: getCompensationData(data, NORMAL_RANGE),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(116, 116, 116, 0.15)"],
                [1, "rgba(127, 196, 133, 0.15)"],
              ],
            },
          },
          {
            from: SALARY,
            to: PAYING_LESS_THAN_MARKET,
            weight: getCompensationData(data, PAYING_LESS_THAN_MARKET),
            color: {
              linearGradient: { x1: 0, x2: 1, y1: 0, y2: 0 },
              stops: [
                [0, "rgba(116, 116, 116, 0.15)"],
                [1, "rgba(248, 183, 136, 0.15)"],
              ],
            },
          },
        ],
        states: {
          inactive: {
            enabled: false, // Disable fade-out for inactive nodes
          }
        }
      },
    ],
  };
};
