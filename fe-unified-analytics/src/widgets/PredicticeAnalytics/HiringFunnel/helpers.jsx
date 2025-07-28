import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, getChartHeight } from "../../../../../../utils/helpers";

export const VIEW_MORE_DISABLED_TEXT =
  "Kindly choose a specific client to access detailed analytics. The Hiring Funnel details cannot be merged across multiple Mojo clients or instances.";

const PARTIAL_DATA_COLORS = ["#525DC2", "#649EF5", "#59CEE0", "#85CB8B"];
const COMPLETE_DATA_COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
];

const NON_SPONSORED_COLUMNS = [
  { key: "SOURCED_COUNT", display: "Sourced" },
  { key: "SUBMISSION_COUNT", display: "Submissions" },
  { key: "SCREENING_COUNT", display: "Screening" },
  { key: "INTERVIEW_COUNT", display: "Interviews" },
  { key: "ONBOARDING_COUNT", display: "Hires" }
]
const SPONSORED_COLUMNS = [
  { key: "JOVEO_CLICKS", display: "Clicks" },
  { key: "JOVEO_APPLIES", display: "Applications" },
]

export const parseFunnelData = (data, selectedMetric) => {
  if (selectedMetric?.key === "ALL_SOURCES") {
    const stats = NON_SPONSORED_COLUMNS
      .map((item) => ({
        title: item.display,
        value: data.reduce((acc, curr) => acc + parseInt(curr[item.key]), 0),
      }))
      .map((item, index, self) => ({
        ...item,
        drop: index === 0 ? null : (item.value / self[index - 1].value * 100).toFixed(2) + "% drop"
      }))
    return {
      stats,
      parsedData: stats.map((item) => ({
        name: item.title,
        value: item.value,
      })),
    }
  } else if (selectedMetric?.key === "SPONSORED") {
    const filteredData = data.filter(item => item.IS_SPONSORED_JOB === "true")
    const stats = [...SPONSORED_COLUMNS, ...NON_SPONSORED_COLUMNS].map((item) => ({
      title: item.display,
      value: filteredData.reduce((acc, curr) => acc + parseInt(curr[item.key]), 0),
    }))
      .map((item, index, self) => ({
        ...item,
        drop: index === 0 ? null : (item.value / self[index - 1].value * 100).toFixed(2) + "% drop"
      }))
    return {
      stats,
      parsedData: stats.map((item) => ({
        name: item.title,
        value: item.value,
      })),
    }
  } else if (selectedMetric?.key === "NON_SPONSORED") {
    const filteredData = data.filter(item => item.IS_SPONSORED_JOB === "false")
    const stats = [...SPONSORED_COLUMNS, ...NON_SPONSORED_COLUMNS]
      .map((item) => ({
        title: item.display,
        value: filteredData.reduce((acc, curr) => acc + parseInt(curr[item.key]), 0),
      }))
      .map((item, index, self) => ({
        ...item,
        drop: index === 0 ? null : (item.value / self[index - 1].value * 100).toFixed(2) + "% drop"
      }))
    return {
      stats,
      parsedData: stats.map((item) => ({
        name: item.title,
        value: item.value,
      })),
    }
  }
};

const getSeriesData = (data) => {
  if (!data) {
    return null;
  }

  const entries = [
    ...data.map((item) => ({
      y:
        item.value === 0
          ? 0.02
          : item.value,
      name: item.name,
    })),
    {
      y:
        data[data.length - 1].value === 0
          ? 0.02
          : data[data.length - 1].value,
      name: data[data.length - 1].name,
    },
  ]

  const seriesData = [
    {
      type: "areaspline",
      data: entries,
      zoneAxis: "x",
      zones: data.map((_, index) => ({
        value: index + 1,
        color:
          data.length <= 4
            ? PARTIAL_DATA_COLORS[index]
            : COMPLETE_DATA_COLORS[index],
      })),
      states: {
        inactive: {
          opacity: 1,
        },
      },
    },
  ];

  const seriesMinValue = Math.min(...data.map((dataObj) => dataObj.value));

  const seriesMaxValue = Math.max(...data.map((dataObj) => dataObj.value));

  if (seriesMinValue <= 0) {
    seriesData.push({
      type: "areaspline",
      data: [
        ...data.map((item) => ({
          y: -seriesMaxValue / 20,
          name: item.name,
        })),
        {
          y: -seriesMaxValue / 20,
          name: data[data.length - 1].name,
        },
      ],
      enableMouseTracking: false, // Disable hover for this series
      zoneAxis: "x",
      zones: data.map((_, index) => ({
        value: index + 1,
        color:
          data.length <= 4
            ? PARTIAL_DATA_COLORS[index]
            : COMPLETE_DATA_COLORS[index],
      })),
      states: {
        inactive: {
          opacity: 1,
        },
      },
    });
  }

  return seriesData;
};

export const constructFunnelChart = (data) => {

  return {
    chart: {
      height: 250,
      margin: 0,
    },
    title: {
      text: "",
    },
    xAxis: {
      visible: false,
      legend: {
        enabled: false,
      },
    },
    yAxis: {
      visible: false,
      min: 0.01,
      legend: {
        enabled: false,
      },
      type: "logarithmic",
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={formatNumberThousandSeparatedWithoutCurrency(this.y === 0.02 ? 0 : this.y)}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      areaspline: {
        marker: {
          enabled: false,
        },
      },
    },
    series: getSeriesData(data),
  };
};
