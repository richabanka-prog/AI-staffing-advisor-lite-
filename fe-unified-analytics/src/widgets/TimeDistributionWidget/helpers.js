import React from "react";
import Highcharts from "highcharts";
import Heat from "highcharts/modules/heatmap";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";

import { formatNumber, formatTableData, isColorAxisRequired } from "../../utils/helpers";
import { CURRENCY_KEYS, CURRENCY_KEY_TO_SIGN_MAP } from "../../constants/AppConstants"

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

const parseTimeChartData = (data, config, targetKey, valueKey) => {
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
    const target = item[targetKey];
    for (let [day, value] of Object.entries(target)) {
      const dayIndex = DAY_SLOTS.findIndex((slot) => day.toLocaleLowerCase().startsWith(slot.toLocaleLowerCase()));
      const targetValue = value[valueKey] || 0
      const slotIndex = dayIndex * TIME_SLOTS.length + timeIndex;
      timeSlots[slotIndex].value += targetValue;
      timeSlots[slotIndex].color =
        timeSlots[slotIndex].value === 0 ? MIN_COLOR : "";
    }
  });
  return timeSlots;
};

const getColorAxisLabelPrefix = (displayKey, currencyKey) => {
  if (CURRENCY_KEYS.includes(displayKey)) {

    if (currencyKey.toLowerCase() === 'chf') {

      return `${CURRENCY_KEY_TO_SIGN_MAP[currencyKey]} `;
    }
    return CURRENCY_KEY_TO_SIGN_MAP[currencyKey];
  }

  return "";
};

export const constructTimeChart = (
  data,
  config,
  targetKey,
  valueKey,
  display,
  isNormalWidget
) => {
  const timeSlots = parseTimeChartData(data, config, targetKey, valueKey);
  const colorAxisRequired = isColorAxisRequired(timeSlots);
  const displayKey = display;

  const currencyKey = (() => {
    if (!data || data.length === 0) {
      return CURRENCY_KEYS.DOLLAR;
    }

    const firstDataObj = data[0];

    for (const key in firstDataObj) {
      if (key.endsWith("currency") && firstDataObj[key].value) {
        return firstDataObj[key].value;
      }
    }
    return CURRENCY_KEYS.DOLLAR;
  })()

  const getColorAxisConfig = () => {
    if (isNormalWidget) {
      return {
        align: "left",
        x: -30,
      };
    }
    return null;
  };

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
      ...getColorAxisConfig(),
    },

    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const day = getPointCategoryName(this.point, "x");
        const time = getPointCategoryName(this.point, "y");
        const value = formatTableData(this.point.value, currencyKey, displayKey);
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
          return `${getColorAxisLabelPrefix(
            displayKey,
            currencyKey
          )}${formatNumber(this.value)}`;
        },

      },
    },

    series: [
      {
        name: `${displayKey} during days`,
        borderWidth: 5,
        color: "white",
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
