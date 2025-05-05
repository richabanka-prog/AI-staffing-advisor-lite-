import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../utils/helpers";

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

// const COMPENSATION_DATA_KEYS = {
//   [JOBS]: "job_compensation_widget.count",
//   [SALARY]: "job_compensation_widget.jobs_with_salary_data",
//   [NO_SALARY_DATA]: "job_compensation_widget.jobs_without_salary_data",
//   [PAYING_MORE_THAN_MARKET]: "job_compensation_widget.paying_more_than_market",
//   [NORMAL_RANGE]: "job_compensation_widget.paying_in_range_of_market",
//   [PAYING_LESS_THAN_MARKET]: "job_compensation_widget.paying_less_than_market",
// };

export const getCompensationData = (data, targetKey, valueKey) => {
  const compensationData = data?.[targetKey]?.[valueKey];
  return compensationData;
};

export const constructChartOptions = (data, config, uiConfig) => {
  return {
    chart: {
      type: "sankey",
      height: getChartHeight(uiConfig?.width, config, 260, 280, 300),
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
      enabled: false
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
            weight: getCompensationData(data, config?.jobWithSalaryTargetKey, config?.jobWithSalaryValueKey),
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
            weight: getCompensationData(data, config?.jobWithoutSalaryTargetKey, config?.jobWithoutSalaryValueKey),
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
            weight: getCompensationData(data, config?.payingMoreThanMarketTargetKey, config?.payingMoreThanMarketValueKey),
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
            weight: getCompensationData(data, config?.payingInRangeOfMarketTargetKey, config?.payingInRangeOfMarketValueKey),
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
            weight: getCompensationData(data, config?.payingLessThanMarketTargetKey, config?.payingLessThanMarketValueKey),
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
