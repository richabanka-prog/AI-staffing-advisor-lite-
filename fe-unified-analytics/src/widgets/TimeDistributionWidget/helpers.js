import React from "react";
import Highcharts from "highcharts";
import Heat from "highcharts/modules/heatmap";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";

import { formatUAData, isColorAxisRequired } from "../../utils/helpers";
import { CURRENCY_KEYS, DEVICE_SIZES_PX } from "../../constants/AppConstants";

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
      const dayIndex = DAY_SLOTS.findIndex((slot) =>
        day.toLocaleLowerCase().startsWith(slot.toLocaleLowerCase())
      );
      const targetValue = value[valueKey] || 0;
      const slotIndex = dayIndex * TIME_SLOTS.length + timeIndex;
      timeSlots[slotIndex].value += targetValue;
      timeSlots[slotIndex].color =
        timeSlots[slotIndex].value === 0 ? MIN_COLOR : "";
    }
  });
  return timeSlots;
};

export const constructTimeChart = (
  data,
  config,
  targetKey,
  valueKey,
  display,
  isNormalWidget,
  uiConfig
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
  })();

  const getColorAxisConfig = () => {
    console.log(
      !config?.viewMore &&
        !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE,
      config?.viewMore &&
        !(
          !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.MOBILE
        )
    );

    if (isNormalWidget) {
      return {
        align:
          (!config?.viewMore &&
            !(
              !!uiConfig &&
              !!uiConfig.width &&
              uiConfig.width < DEVICE_SIZES_PX.MOBILE
            )) ||
          (config?.viewMore &&
            !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.MOBILE)
            ? "center"
            : "left",
        x: 10,
      };
    }
    return {
      align:
        (!config?.viewMore &&
          !(
            !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.MOBILE
          )) ||
        (config?.viewMore &&
          !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.MOBILE)
          ? "center"
          : "left",
    };
  };

  return {
    chart: {
      type: "heatmap",
      plotBorderWidth: 0,
      height:
        !config?.viewMore &&
        !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 290
          : !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 225
          : !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.TABLET
          ? 290
          : 340,
      spacing:
        !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? [10, 10, 0, 10]
          : [32, 32, 0, 32],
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
        const value = formatUAData({
          value: this.point.value,
          currency: currencyKey,
          column: displayKey,
          type: "standard",
        });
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
          return formatUAData({
            value: this.value,
            currency: currencyKey,
            column: displayKey,
            type: "compact",
          });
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
