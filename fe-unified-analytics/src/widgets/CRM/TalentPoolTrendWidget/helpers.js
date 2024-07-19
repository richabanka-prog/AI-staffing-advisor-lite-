import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency, getFormattedDate } from "../../../utils/helpers";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { parseDateToCurrentTimezone } from "../../../utils/dateHelpers";

const ALL_LOCATIONS = {
  display: "All Locations",
  key: "",
};

export const COUNTRY_ID = "crm_talent_pool_data.country";

const getDateList = (data, dateKey) =>
  data.map((trendAnalysisObj) => trendAnalysisObj[dateKey].value);

const getData = (data, config) =>
  data.map(
    (item) =>
      item?.[config?.candidateCountTargetKey][config?.candidateCountValueKey]
  );

export const constructChart = ({
  data,
  config,
  uiConfig,
  selectedMetricLabel,
  selectedCountryLabel,
}) => {
  if (!data?.length) {
    return null;
  }

  data.sort(
    (a, b) =>
      new Date(a[config.dateTargetKey][config.dateValueKey]) -
      new Date(b[config.dateTargetKey][config.dateValueKey])
  );

  const dates = getDateList(data, config?.dateTargetKey);

  return {
    chart: {
      type: "spline",
      height:
        !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 150
          : 280,
    },
    title: false,
    xAxis: {
      categories: dates,
      title: {
        text: "(Dates)",
      },
      labels: {
        step:
          !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.MOBILE
            ? 7
            : Math.ceil(dates.length / 7), // show max 15 labels on x axis
        allowOverlap: false,
        style: {
          color: "#777777",
          fontStyle: "normal",
          fontWeight: "400",
          fontSize: "0.8rem",
        },
        formatter: function () {
          const d = parseDateToCurrentTimezone(this.value, "T");
          const day = d.getUTCDate();
          const month = d.toLocaleDateString("en-US", {
            month: "short",
            timeZone: "UTC",
          });
          const currentXAxisLabel = `${day} ${month}`;
          return currentXAxisLabel; // Display label for the first occurrence
        },
      },
    },
    yAxis: {
      gridLineDashStyle: "longdash",
      min: 0,
      title: {
        text: "(Candidates in pool)",
      },
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = getFormattedDate(this.x);
        const multiSeriesList = [
          {
            label: selectedMetricLabel,
            value: formatNumberThousandSeparatedWithoutCurrency(this.y) || "0",
          },
          {
            label: "Location",
            value: selectedCountryLabel,
          },
        ];
        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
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
        name: "",
        marker: {
          symbol: "circle",
          fillColor: "#5C6BC0",
          lineWidth: 0,
        },
        color: "#5C6BC0",
        dashStyle: "Solid",
        showInLegend: false,
        data: getData(data, config),
      },
    ],
    credits: {
      enabled: false,
    },
  };
};

export const parseLocations = (locationStr) => {
  try {
    const locationArr = JSON.parse(locationStr);
    if (!locationArr || !locationArr?.length === 0) return [ALL_LOCATIONS];
    return [
      ALL_LOCATIONS,
      ...locationArr.map((item) => ({
        display: Object.values(item)[0],
        key: Object.values(item)[0],
      })),
    ];
  } catch (e) {
    return [ALL_LOCATIONS];
  }
};
