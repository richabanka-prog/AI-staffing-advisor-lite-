import React from "react";
import Highcharts from "highcharts";
import Heat from "highcharts/modules/heatmap";
import { renderToStaticMarkup } from "react-dom/server";

import {
  getFormattedSpend,
  formatNumberThousandSeparatedWithoutCurrency,
  formatNumber,
  isColorAxisRequired,
} from "../../utils/helpers";
import ChartTooltip from "../../components/common/ChartTooltip";

Heat(Highcharts);

function getPointCategoryName(point, dimension) {
  var series = point.series,
    isY = dimension === "y",
    axis = series[isY ? "yAxis" : "xAxis"];
  return axis.categories[point[isY ? "y" : "x"]];
}

const TIME_SLOTS = [
  "00:00",
  "03:00",
  "06:00",
  "09:00",
  "12:00",
  "15:00",
  "18:00",
  "21:00",
  // "24:00",
];
const DAY_SLOTS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MIN_COLOR = "#E8E8E8";

const parseTimeChartData = (data, config, filter) => {
  const timeSlots = [];
  DAY_SLOTS.forEach((_, di) => {
    TIME_SLOTS.forEach((_, ti) => {
      timeSlots.push({ x: di, y: ti, value: 0, color: MIN_COLOR });
    });
  });
  data.forEach((item) => {
    const timeStart =
      item[config.timeSlotTargetKey][config.timeSlotValueKey].split(" - ")[0];
    const timeIndex = TIME_SLOTS.findIndex((slot) => slot === timeStart);
    const target = item[filter.targetKey]
    for (let [day, value] of Object.entries(target)) {
      const dayIndex = DAY_SLOTS.findIndex((slot) => slot === day);
      const targetValue = !isNaN(value[filter.valueKey].split("%")[0]) ? Number(value[filter.valueKey].split("%")[0]) : 0;
      const slotIndex = dayIndex * TIME_SLOTS.length + timeIndex;
      timeSlots[slotIndex].value += targetValue;
      timeSlots[slotIndex].color =
        timeSlots[slotIndex].value === 0 ? MIN_COLOR : "";
    }
  });
  return timeSlots;
};

const CURRENCY_KEYS = ["Spend"];

const getColorAxisLabelPrefix = (displayKey) => {
  if (CURRENCY_KEYS.includes(displayKey)) return "$";

  return "";
};

export const constructTimeChart = (data, config, filter) => {
  const timeSlots = parseTimeChartData(data, config, filter);
  const colorAxisRequired = isColorAxisRequired(timeSlots);
  const displayKey = filter.display;

  return {
    chart: {
      type: "heatmap",
      plotBorderWidth: 0,
      height: 340,
      spacing: [32, 32, 0, 32],
      marginBottom: 100,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },

    xAxis: {
      categories: DAY_SLOTS,
    },

    yAxis: {
      title: null,
      categories: TIME_SLOTS,
      reversed: true,
    },

    accessibility: {
      enabled: false,
    },

    legend: {
      layout: "horizontal",
      borderWidth: 0,
      backgroundColor: "rgba(255,255,255,0.85)",
      floating: true,
      verticalAlign: "bottom",
      y: 0,
    },

    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const day = getPointCategoryName(this.point, "x");
        const time = getPointCategoryName(this.point, "y");
        // const value =
        //   displayKey.toLowerCase() === "spend"
        //     ? getFormattedSpend(this.point.value)
        //     : formatNumberThousandSeparatedWithoutCurrency(this.point.value);
        const value = `${this.point.value}%`
        return renderToStaticMarkup(
          <ChartTooltip
            title={`${day} at ${time}`}
            label={displayKey}
            value={value}
          />
        );
      },
    },
    colorAxis: {
      stops: [
        [0, "#E8E8E8"],
        [0.25, "#CED5FF"],
        [0.5, "#9FAEFF"],
        [0.75, "#6C7FEE"],
        [1, "#485ABB"],
      ],
      visible: colorAxisRequired,
      min: 0,
      tickAmount: 3,
      labels: {
        formatter: function () {
          if (!Number.isInteger(this.value)) {
            return "";
          }

          return `${getColorAxisLabelPrefix(displayKey)}${formatNumber(
            this.value
          )}`;
        },
      },
    },

    series: [
      {
        name: `${displayKey} during days`,
        borderWidth: 5,
        color: "white",
        // data: [
        //     [0, 0, 10], [0, 1, 19], [0, 2, 8], [0, 3, 24], [0, 4, 67], [0, 5, 34], [0, 6, 98], [0, 7, 12], [0, 8, 45],
        //     [1, 0, 92], [1, 1, 58], [1, 2, 78], [1, 3, 117], [1, 4, 48], [1, 5, 34], [1, 6, 98], [1, 7, 12], [1, 8, 45],
        //     [2, 0, 35], [2, 1, 15], [2, 2, 123], [2, 3, 64], [2, 4, 52], [2, 5, 34], [2, 6, 98], [2, 7, 12], [2, 8, 45],
        //     [3, 0, 72], [3, 1, 132], [3, 2, 114], [3, 3, 19], [3, 4, 16], [3, 5, 34], [3, 6, 98], [3, 7, 12], [3, 8, 45],
        //     [4, 0, 38], [4, 1, 5], [4, 2, 8], [4, 3, 117], [4, 4, 115], [4, 5, 34], [4, 6, 98], [4, 7, 12], [4, 8, 45],
        //     [5, 0, 88], [5, 1, 32], [5, 2, 12], [5, 3, 6], [5, 4, 120], [5, 5, 34], [5, 6, 98], [5, 7, 12], [5, 8, 45],
        //     [6, 0, 13], [6, 1, 44], [6, 2, 88], [6, 3, 98], [6, 4, 96], [6, 5, 34], [6, 6, 98], [6, 7, 12], [6, 8, 45],
        // ],
        data: timeSlots,
        dataLabels: {
          enabled: false,
        },
        states: {
          hover: {
            brightness: -0.15,
          },
        },
      },
    ],
  };
};
