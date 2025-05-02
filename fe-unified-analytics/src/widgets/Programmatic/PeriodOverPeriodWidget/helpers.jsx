import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { differenceInDays, format, subDays, startOfMonth, isSameDay, isAfter, subMonths } from "date-fns";

import { Legend, LegendContainer, DateRangeString, PeriodFilterString } from "./styles"

import ChartTooltip from "../../../components/common/ChartTooltip";

import {
  getCurrencyKey,
  formatUAData,
  getYAxisLabel,
  getChartHeight,
} from "../../../utils/helpers";
import { DATE_OPTIONS } from "../../../constants/AppConstants";
import { formatDateWithTimeFilter, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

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

export const constructChart = ({ data, key, displayKey, daysDifference, config, uiConfig, timeFilter, weekStartDay }) => {
  if (!data?.length || !key) {
    return null;
  }

  const weekStart = parseInt(weekStartDay || 1)

  data.sort(
    (a, b) =>
      new Date(a[config.dateTargetKey][config.dateValueKey]) -
      new Date(b[config.dateTargetKey][config.dateValueKey])
  );

  let currentData = data.filter(item => item[config.periodTargetKey]?.[config.periodValueKey] === "Current")
  let previousData = data.filter(item => item[config.periodTargetKey]?.[config.periodValueKey] === "Previous")

  if (currentData?.length !== previousData?.length) {
    previousData = previousData.filter(item => {
      const doesCurrentExist = currentData?.find(curr => curr[config.modifiedDateTargetKey][config.modifiedDateValueKey] === item[config.modifiedDateTargetKey][config.modifiedDateValueKey])
      return !!doesCurrentExist
    })
  }

  currentData = currentData.map((item) => ({
    x: Date.parse(item[config.modifiedDateTargetKey][config.modifiedDateValueKey]),
    y: formatNumber(
      ((key.toLocaleLowerCase().includes("cta") || key.toLocaleLowerCase().includes("ath"))
        ? Number(item[key]?.rendered.split("%")[0])
        : item[key]?.value) || 0
    ),
  }))

  previousData = previousData.map((item) => ({
    x: Date.parse(item[config.modifiedDateTargetKey][config.modifiedDateValueKey]),
    y: formatNumber(
      ((key.toLocaleLowerCase().includes("cta") || key.toLocaleLowerCase().includes("ath"))
        ? Number(item[key]?.rendered.split("%")[0])
        : item[key]?.value) || 0
    ),
  }))

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      type: "spline",
      height: getChartHeight(uiConfig?.width, config, 150, 280, 280),
    },
    title: false,
    xAxis: {
      type: "datetime",
      labels: {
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
          return formatDateWithTimeFilter({ value: this.value, timeFilter, returnType: "html", weekStartDay: weekStart });
        },
      },
    },
    yAxis: {
      gridLineDashStyle: "longdash",
      min: 0,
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
        const prevDateEntry = data.find(
          (item) =>
            item[config.periodTargetKey][config.periodValueKey] ===
            "Previous" &&
            Date.parse(item[config.modifiedDateTargetKey][config.modifiedDateValueKey]) === this.x
        )
        const previousDate = !!prevDateEntry ? prevDateEntry[config.dateTargetKey][config.dateValueKey] : decreaseDate(this.x, daysDifference);
        const prevDate = Date.parse(previousDate)
        const multiSeriesList = this.points.map((point) => ({
          label: point.series.name.startsWith("Previous")
            ? formatDateWithTimeFilter({ value: prevDate, timeFilter, weekStartDay: weekStart })
            : formatDateWithTimeFilter({ value: currentDate, timeFilter, weekStartDay: weekStart }),
          value: formatUAData({
            column: displayKey,
            value: point.y,
            currency: currencyKey,
            type: "standard",
          }),
        }));
        if (multiSeriesList?.length === 1) {
          multiSeriesList.unshift({
            label: formatDateWithTimeFilter({ value: prevDate, timeFilter, weekStartDay: weekStart }),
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
        data: previousData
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
        data: currentData
      },
    ],
    credits: {
      enabled: false,
    },
  };
};

export const getCacheTableValue = (option, filters, config) => {
  if (!option || !filters?.date) return ""
  const startDate = parseDateToCurrentTimezone(filters.date?.split(" ")?.[0] || "")
  const endDate = parseDateToCurrentTimezone(filters.date.split(" to ")[1].split(" ")?.[0] || "")
  const threeMonthsAgo = subMonths(new Date(), 3)

  switch (option.value) {
    case "pp": {
      const dataStartMonth = startOfMonth(threeMonthsAgo)
      const diff = differenceInDays(endDate, startDate)
      const startDateWithDiff = subDays(startDate, diff)
      if (isSameDay(startDateWithDiff, dataStartMonth) || isAfter(startDateWithDiff, dataStartMonth)) {
        return "NEW"
      } else {
        return "OLD"
      }
    }
    case "ppmdw": {
      const dataStartMonth = startOfMonth(threeMonthsAgo)
      const diff = differenceInDays(endDate, startDate)
      const startDateWithDiff = subDays(startDate, diff + 7)
      if (isSameDay(startDateWithDiff, dataStartMonth) || isAfter(startDateWithDiff, dataStartMonth)) {
        return "NEW"
      } else {
        return "OLD"
      }
    }
    default:
      return "OLD"
  }
}
