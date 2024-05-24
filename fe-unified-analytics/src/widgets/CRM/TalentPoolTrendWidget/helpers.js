import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { differenceInDays, format, subDays } from "date-fns";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { getFormattedDate, withTracing } from "../../../utils/helpers";
import {
  CURRENCY_KEY_TO_SIGN_MAP,
  DATE_OPTIONS,
  DEVICE_SIZES_PX,
} from "../../../constants/AppConstants";
import { UNITS_CONFIG } from "../../../constants/Units";
import { getLookerData } from "../../../services/apis";
import { useQuery } from "react-query";

export const COUNTRY_ID = "crm_talent_pool_data.country";
export const METRIC_ID = "name";

export const buildPayload = () => {
  const payload = {
    model: "crm",
    view: "crm_engagement_rate",
    fields: ["crm_engagement_rate.campaign"],
    filters: {
      "crm_engagement_rate.date_date": "this month",
    },
    sorts: ["crm_engagement_rate.campaign"],
    limit: -1,
    cache: true,
  };
  return payload;
};

export const useFetchCountryListData = (payload) => {
  return useQuery(["countryList"], () => withTracing(getLookerData, payload), {
    staleTime: Infinity,
    retry: 1,
    enabled:
      !!localStorage.getItem("accessToken") &&
      !!localStorage.getItem("lookerAccessToken"),
  });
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
};

const formatNumber = (num) => {
  if (Number.isInteger(num)) {
    return num;
  } else {
    return parseFloat(num.toFixed(2));
  }
};

const getDateList = (data, dateKey) =>
  data.map((trendAnalysisObj) => trendAnalysisObj[dateKey].value);

const getData = (data, config) => {
  return data.map((item) => [
    Date.parse(item?.[config?.dateTargetKey][config?.dateValueKey]),
    item?.[config?.candidateCountTargetKey][config?.candidateCountValueKey],
  ]);
};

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
        step: 5, // show max 5 labels on x axis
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
            value: this.y,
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
