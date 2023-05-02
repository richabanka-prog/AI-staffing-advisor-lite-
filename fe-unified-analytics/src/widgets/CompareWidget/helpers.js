import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  getFormattedSpend,
} from "../../utils/helpers";

export const parseData = (data) => {
  return data.map((d) => ({
    date: d["view_combined_event.date"].value,
    spend: d["sponsored_job_count.sponsored_jobs_count"].value || 0,
    jobs: d["view_combined_event.Spend"].value || 0,
    clicks: d["view_combined_event.Clicks"].value || 0,
    cta: d["view_combined_event.CTA"].value || 0,
    applies: d["view_combined_event.Applies"].value || 0,
  }));
};

const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "short" });
  const year = date.getFullYear();
  return `${day} ${month}, ${year}`;
};

export const constructChart = (
  data,
  displayKey1,
  displayKey2,
  valueKey1,
  valueKey2,
  isRatio
) => {
  const sortedData = data.sort(
    (a, b) =>
      new Date(a["view_combined_event.date"].value) -
      new Date(b["view_combined_event.date"].value)
  );

  let series = null;
  if (!isRatio) {
    series = [
      {
        name: displayKey1,
        type: "column",
        color: "#96A0FF",
        yAxis: 1,
        data: sortedData.map((spend) => ({
          x: Date.parse(spend["view_combined_event.date"].value),
          y: spend[valueKey1].value || 0,
        })),
      },
      {
        name: displayKey2,
        type: "spline",
        color: "#525DC2",
        marker: {
          enabled: false,
        },
        data: sortedData.map((job) => ({
          x: Date.parse(job["view_combined_event.date"].value),
          y: job[valueKey2].value || 0,
        })),
      },
    ];
  } else {
    series = [
      {
        name: `${displayKey1}/${displayKey2} ratio`,
        type: "area",
        lineWidth: 3,
        marker: {
          enabled: false,
        },
        fillColor: "rgba(198, 208, 255, 0.3)",
        data: sortedData.map((job) => ({
          x: Date.parse(job["view_combined_event.date"].value),
          y: (job[valueKey1].value && job[valueKey2].value) ? (job[valueKey1].value / job[valueKey2].value) : 0,
        })),
      },
    ];
  }

  return {
    chart: {
      height: 250,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = formatDate(this.x);
        const value1 = Number(this.y.toFixed(2));
        if (this.series.name.includes("ratio")) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={formattedDate}
              label={this.series.name}
              value={value1.toString()}
            />
          );
        }
        const key = this.series.name === displayKey1 ? valueKey2 : valueKey1;
        const value2 = sortedData.find(
          (item) =>
            Date.parse(item["view_combined_event.date"].value) === this.x
        )[key].value || 0;
        const seriesValue1 = key === valueKey2 ? value1 : value2;
        const seriesValue2 = key === valueKey1 ? value1 : value2;

        const currencyKeys = ["spend", "cpa", "cpc"];
        const multiSeriesList = [
          {
            label: displayKey1,
            value: currencyKeys.includes(displayKey1.toLowerCase())
              ? getFormattedSpend(seriesValue1)
              : formatNumberThousandSeparatedWithoutCurrency(seriesValue1),
          },
          {
            label: displayKey2,
            value: currencyKeys.includes(displayKey2.toLowerCase())
              ? getFormattedSpend(seriesValue2)
              : formatNumberThousandSeparatedWithoutCurrency(seriesValue2),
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
    xAxis: [
      {
        type: "datetime",
        labels: {
          formatter: function () {
            return new Date(this.value).getDate();
          },
        },
      },
    ],
    yAxis: [
      {
        labels: {
          style: {
            color: "#777777",
          },
        },
        title: {
          enabled: false,
        },
        opposite: true,
      },
      {
        title: {
          enabled: false,
        },
        labels: {
          style: {
            color: "#777777",
          },
        },
        opposite: false,
      },
    ],
    legend: {
      enabled: false,
    },
    series,
    plotOptions: {
      series: {
        lineWidth: 3,
        pointWidth: 20,
        borderRadiusTopLeft: "5px",
        borderRadiusTopRight: "5px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
    },
  };
};
