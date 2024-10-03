import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { differenceInDays, endOfWeek, format, getWeek, startOfWeek, subDays } from "date-fns";

import { Legend, LegendContainer, DateRangeString, PeriodFilterString } from "./styles"

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  getFormattedDate,
  getCurrencyKey,
  formatUAData,
  getYAxisLabel,
  getChartHeight,
} from "../../../utils/helpers";
import { CURRENCY_KEY_TO_SIGN_MAP, DATE_OPTIONS, DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { UNITS_CONFIG } from "../../../constants/Units";
import { formateDateWithTimeFilter, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

const getDateRangeString = (label, dateFilterString) => {
  const [d1, d2] = dateFilterString.split(" to ");
  const date1 = new Date(d1);
  const date2 = new Date(d2);

  return `${label} ${format(date1, "dd MMM yyyy")} - ${format(date2, "dd MMM yyyy")}`;
};

export const getDayDifference = (dateFilter) => {
  let dateFilterStr = "";
  if (dateFilter.includes("this month")) {
    const option = DATE_OPTIONS.find((item) => item.key === "this month");
    dateFilterStr = option.getDateFilterString();
  } else {
    dateFilterStr = dateFilter;
  }
  const [d1, d2] = dateFilterStr.split(" to ");
  const date1 = new Date(d1.split(" ")[0]);
  const date2 = new Date(d2.split(" ")[0]);
  const diff = differenceInDays(date2, date1) + 1;
  return diff;
}

export const getPeriodCompareLegend = (periodFilter, uiConfig) => {
  return (
    <Legend screenWidth={uiConfig?.width}>
      <div>
        <span className="l1" />
        <PeriodFilterString screenWidth={uiConfig?.width}>{periodFilter}</PeriodFilterString>
      </div>
    </Legend>
  );
};

export const getCurrentDateLegend = (filters, uiConfig) => {
  let dateRangeString = null
  if (!!filters?.date) {
    if (filters.date.includes("this month")) {
      const option = DATE_OPTIONS.find((item) => item.key === "this month");
      let label = option ? option.display : "Custom";
      const dateFilterString = option.getDateFilterString();
      dateRangeString = getDateRangeString(label, dateFilterString);
    } else {
      const option = DATE_OPTIONS.find(
        (item) => item.getDateFilterString() === filters.date
      );
      let label = option ? option.display : "Custom";
      dateRangeString = getDateRangeString(label, filters.date);
    }
    return (
      <Legend screenWidth={uiConfig?.width}>
        <LegendContainer>
          <span className="l2" />
          <DateRangeString>{dateRangeString}</DateRangeString>
        </LegendContainer>
      </Legend>
    )
  }
  return null
}

const formatNumber = (num) => {
  if (Number.isInteger(num)) {
    return num;
  } else {
    return parseFloat(num.toFixed(2));
  }
};

const getDateList = (data, dateKey, periodTargetKey, periodValueKey) => {
  const currentValuesList = data
    .filter(
      (item) => item[periodTargetKey]?.[periodValueKey] === "Current"
    )
  const prevValueList = data
    .filter(
      (item) => item[periodTargetKey]?.[periodValueKey] === "Previous"
    )
  if (currentValuesList.length > prevValueList.length) {
    return currentValuesList.map((trendAnalysisObj) => trendAnalysisObj[dateKey].value);
  }
  return prevValueList.map((trendAnalysisObj) => trendAnalysisObj[dateKey].value);
};

const getPreviousData = (data, key, dateTargetKey, dateValueKey, periodTargetKey, periodValueKey) => {
  return data
    .filter(
      (item) => item[periodTargetKey]?.[periodValueKey] === "Previous"
    )
    .map((item) => ({
      x: Date.parse(item[dateTargetKey][dateValueKey]),
      y: formatNumber(
        ((key.toLocaleLowerCase().includes("cta") || key.toLocaleLowerCase().includes("ath"))
          ? Number(item[key]?.rendered.split("%")[0])
          : item[key]?.value) || 0
      ),
    }));
};

const getCurrentData = (data, key, dateTargetKey, dateValueKey, periodTargetKey, periodValueKey) => {
  return data
    .filter(
      (item) => item[periodTargetKey]?.[periodValueKey] === "Current"
    )
    .map((item) => ({
      x: Date.parse(item[dateTargetKey][dateValueKey]),
      y: formatNumber(
        ((key.toLocaleLowerCase().includes("cta") || key.toLocaleLowerCase().includes("ath"))
          ? Number(item[key]?.rendered.split("%")[0])
          : item[key]?.value) || 0
      ),
    }));
};

const decreaseDate = (originalDate, daysToDecrease) => {
  const date = new Date(originalDate);
  return format(subDays(date, daysToDecrease), "yyyy-MM-dd")
}

export const constructChart = ({ data, key, displayKey, daysDifference, config, uiConfig, timeFilter }) => {
  if (!data?.length || !key) {
    return null;
  }

  data.sort(
    (a, b) =>
      new Date(a[config.dateTargetKey][config.dateValueKey]) -
      new Date(b[config.dateTargetKey][config.dateValueKey])
  );

  const dates = getDateList(data, config.modifiedDateTargetKey, config.periodTargetKey, config.periodValueKey);

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      type: "spline",
      height: getChartHeight(uiConfig?.width, config, 150, 280, 280),
    },
    title: false,
    xAxis: {
      type: "datetime",
      // categories: dates,
      labels: {
        // step:
        //   !!uiConfig &&
        //     !!uiConfig.width &&
        //     uiConfig.width < DEVICE_SIZES_PX.MOBILE
        //     ? 7
        //     : Math.ceil(dates.length / 15), // show max 15 labels on x axis
        // allowOverlap: true,
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
        useHTML: timeFilter?.display === "Weekly",
        formatter: function () {
          if (!timeFilter || timeFilter?.display === "Daily") {
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
          }
          return formateDateWithTimeFilter(new Date(this.value), timeFilter);
        },
      },
    },
    yAxis: {
      gridLineDashStyle: "longdash",
      title: {
        text: getYAxisLabel(displayKey, currencyKey),
      },
    },
    tooltip: {
      shared: true,
      crosshairs: true,
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const currentDate = this.x;
        const prevDateData = data.find(
          (item) =>
            item[config.periodTargetKey][config.periodValueKey] ===
            "Previous" &&
            item[config.dateTargetKey][config.dateValueKey] === this.x
        );
        const prevDate =
          prevDateData?.[config.modifiedDateTargetKey]?.[
          config.modifiedDateValueKey
          ] || decreaseDate(this.x, daysDifference);
        const multiSeriesList = this.points.map((point) => ({
          label: point.series.name.startsWith("Previous")
            ? formateDateWithTimeFilter(Date.parse(prevDate), timeFilter)
            : formateDateWithTimeFilter(currentDate, timeFilter),
          value: formatUAData({
            column: displayKey,
            value: point.y,
            currency: currencyKey,
            type: "standard",
          }),
        }));
        if (multiSeriesList?.length === 1) {
          multiSeriesList.unshift({
            label: formateDateWithTimeFilter(Date.parse(prevDate), timeFilter),
            value: "N/A",
          });
        }
        return renderToStaticMarkup(
          <ChartTooltip title={displayKey} multiSeriesList={multiSeriesList} />
        );
      },
    },
    plotOptions: {
      spline: {
        marker: {
          radius: 4,
          lineColor: "#666666",
          lineWidth: 1,
        },
      },
      states: {
        inactive: {
          opacity: 1,
        },
      },
      series: {
        states: {
          hover: {
            enabled: true,
            halo: {
              size: 0,
            },
          },
        },
        marker: {
          enabled: !!data && data.length === 2,
        },
        lineWidth: 3,
      },
    },
    series: [
      {
        name: "Previous period",
        marker: {
          symbol: "circle",
          fillColor: "#4DCFE1",
          lineWidth: 0,
        },
        color: "#4DCFE1",
        dashStyle: "ShortDash",
        showInLegend: false,
        data: getPreviousData(
          data,
          key,
          config.modifiedDateTargetKey,
          config.modifiedDateValueKey,
          config.periodTargetKey,
          config.periodValueKey
        ),
      },
      {
        name: "Current period",
        marker: {
          symbol: "circle",
          fillColor: "#5C6BC0",
          lineWidth: 0,
        },
        color: "#5C6BC0",
        showInLegend: false,
        data: getCurrentData(
          data,
          key,
          config.modifiedDateTargetKey,
          config.modifiedDateValueKey,
          config.periodTargetKey,
          config.periodValueKey
        ),
      },
    ],
    credits: {
      enabled: false,
    },
  };
};
