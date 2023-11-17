import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { format } from "date-fns";

import ChartTooltip from "../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../utils/helpers";

const CURRENCY_KEYS = ["spend", "cpa", "cpc", "cph"]

const getDateString = (dateObj) => {
  const dateString = dateObj?.["Date"]?.["value"];
  return dateString;
};

const formatNumber = (num) => {
  if (Number.isInteger(num)) {
    return num;
  } else {
    return parseFloat(num.toFixed(2));
  }
};

const getCumulativeSpend = (dateObj) => {
  return dateObj?.["cumulative_spend"]?.["value"];
};

const getLastCurrentSpendIndex = (spendTrendData) => {
  return spendTrendData.findIndex((spendTrendDataObj) => {
    const dateString = spendTrendDataObj?.["Date"]?.["value"];
    const maxDateString = spendTrendDataObj?.["max_date"]?.["value"];

    const date = new Date(dateString);
    const maxDate = new Date(maxDateString);
    return date > maxDate;
  });
};

export const getCurrentSpendData = (spendTrendData) => {
  if (spendTrendData.length === 0) {
    return [];
  }
  const lastCurrentSpendIndex = getLastCurrentSpendIndex(spendTrendData);
  if (lastCurrentSpendIndex === -1) {
    return [];
  }
  const currentSpendData = [];
  for (let index = 0; index <= lastCurrentSpendIndex; index++) {
    const dateString = getDateString(spendTrendData[index]);
    const cumulativeSpend = getCumulativeSpend(spendTrendData[index]);
    currentSpendData.push({ x: Date.parse(dateString), y: cumulativeSpend });
  }
  return currentSpendData;
};

export const getProjectedSpendData = (spendTrendData) => {
  if (spendTrendData.length === 0) {
    return [];
  }
  let lastCurrentSpendIndex = getLastCurrentSpendIndex(spendTrendData);
  lastCurrentSpendIndex =
    lastCurrentSpendIndex === -1 ? 0 : lastCurrentSpendIndex;
  const currentSpendData = [];
  for (
    let index = lastCurrentSpendIndex;
    index < spendTrendData.length;
    index++
  ) {
    const dateString = getDateString(spendTrendData[index]);
    const cumulativeSpend = getCumulativeSpend(spendTrendData[index]);
    currentSpendData.push({ x: Date.parse(dateString), y: cumulativeSpend });
  }
  return currentSpendData;
};

export const getDay = (value) => {
  const formattedDay = new Date(value).toLocaleDateString(undefined, {
    day: "numeric",
  });

  return formattedDay;
};

export const getSeriesValuesList = (trendAnalysisData, key) => {
  const currentValuesList = trendAnalysisData
    .filter(
      (item) => item["trend_comparison.Prev_Current"]?.value === "Current"
    )
  const prevValueList = trendAnalysisData
    .filter(
      (item) => item["trend_comparison.Prev_Current"]?.value === "Previous"
    )
  if (currentValuesList.length > prevValueList.length) {
    return currentValuesList.map((trendAnalysisObj) => trendAnalysisObj[key].value);
  }
  return prevValueList.map((trendAnalysisObj) => trendAnalysisObj[key].value);
};

const getFormattedDate = (date) => {
  const formattedDay = new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
  });
  const formattedMonth = new Date(date).toLocaleDateString(undefined, {
    month: "short",
  });
  const formattedYear = new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
  });
  return formattedDay + " " + formattedMonth + ", " + formattedYear;
};

export const parseData = (data) => {
  return data.map((trend) => ({
    date: trend["trend_comparison.modified_date"].value,
    previous: trend["trend_comparison.Spend"].Previous.value,
    current: trend["trend_comparison.Spend"].Current.value,
  }));
};

const getPreviousData = (data, key) => {
  return data
    .filter(
      (item) => item["trend_comparison.Prev_Current"]?.value === "Previous"
    )
    .map((item) => ({
      y: formatNumber(
        (key.toLocaleLowerCase().includes("cta")
          ? Number(item[key]?.rendered.split("%")[0])
          : item[key]?.value) || 0
      ),
    }));
};

const getCurrentData = (data, key) => {
  return data
    .filter(
      (item) => item["trend_comparison.Prev_Current"]?.value === "Current"
    )
    .map((item) => ({
      y: formatNumber(
        (key.toLocaleLowerCase().includes("cta")
          ? Number(item[key]?.rendered.split("%")[0])
          : item[key]?.value) || 0
      ),
    }));
};

export const getPeriodDateRangeString = (data) => {
  const prevData = data
    .filter(
      (item) => item["trend_comparison.Prev_Current"]?.value === "Previous"
    )
    .sort((a, b) => new Date(a["trend_comparison.date_output"].value) -
      new Date(b["trend_comparison.date_output"].value)
    )
  const start = new Date(prevData[0]["trend_comparison.date_output"].value);
  const end = new Date(prevData[prevData.length - 1]["trend_comparison.date_output"].value);
  const periodString = `${format(start, "dd MMM")} - ${format(
    end,
    "dd MMM"
  )}, ${end.getFullYear()}`;

  return periodString
};

const decreaseDate = (originalDate, daysToDecrease) => {
  // Convert the original date string to a Date object
  const originalDateTime = new Date(originalDate);

  // Calculate the new date by subtracting the specified number of days
  const newDateTime = new Date(originalDateTime);
  newDateTime.setDate(newDateTime.getDate() - daysToDecrease);

  // Format the new date in the "YYYY-MM-DD" format
  const newDate = newDateTime.toISOString().split('T')[0];

  return newDate;
}

export const constructChart = (data, key, displayKeyValue, daysDifference) => {
  if (!data?.length || !key) {
    return null;
  }

  data.sort(
    (a, b) =>
      new Date(a["trend_comparison.modified_date"].value) -
      new Date(b["trend_comparison.modified_date"].value)
  );

  const categories = getSeriesValuesList(
    data,
    "trend_comparison.modified_date"
  );

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      type: "spline",
      height: 280,
    },
    title: false,
    xAxis: {
      categories: categories,
      labels: {
        step: Math.ceil(categories.length / 15), // show max 15 labels on x axis
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
        formatter: function () {
          const d = new Date(this.value);
          const day = d.getUTCDate();
          const month = d.toLocaleDateString("en-US", {
            month: "short",
            timeZone: "UTC",
          });
          return `${day} ${month}`;
        },
      },
    },
    yAxis: {
      gridLineDashStyle: "longdash",
      title: {
        text: null,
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
            item["trend_comparison.Prev_Current"].value === "Previous" &&
            item["trend_comparison.modified_date"].value === this.x
        );
        const prevDate = prevDateData?.["trend_comparison.date_output"]?.value || decreaseDate(this.x, daysDifference);
        const multiSeriesList = this.points.map((point) => ({
          label: point.series.name.startsWith("Previous")
            ? getFormattedDate(prevDate)
            : getFormattedDate(currentDate),
          value:
            CURRENCY_KEYS.includes(displayKeyValue.toLowerCase())
              ? formatNumberThousandSeparated(point.y, currencyKey)
              : displayKeyValue.toLowerCase() === "cta"
                ? `${formatNumberThousandSeparatedWithoutCurrency(point.y)}%`
                : formatNumberThousandSeparatedWithoutCurrency(point.y),
        }));
        if(multiSeriesList?.length === 1){
          multiSeriesList.unshift({
            label : getFormattedDate(prevDate),
            value: 'N/A'
          })
        }
        return renderToStaticMarkup(
          <ChartTooltip
            title={displayKeyValue}
            multiSeriesList={multiSeriesList}
          />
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
        dashStyle: "Dash",
        showInLegend: false,
        data: getPreviousData(data, key),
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
        data: getCurrentData(data, key),
      },
    ],
    credits: {
      enabled: false,
    },
  };
};
