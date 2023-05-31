import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  getFormattedSpend,
  formatNumberThousandSeparated,
} from "../../utils/helpers";

export const parseData = (data) => {
  return data.map((d) => ({
    date: d["job_count_derived_table.event_publisher_date"].value,
    spend: d["job_count_derived_table.sponsored_jobs_count"].value || 0,
    jobs: d["job_count_derived_table.Spend"].value || 0,
    clicks: d["job_count_derived_table.Clicks"].value || 0,
    cta: d["job_count_derived_table.CTA"].value || 0,
    applies: d["job_count_derived_table.Applies"].value || 0,
  }));
};

const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "short" });
  const year = date.getFullYear();
  return `${day} ${month}, ${year}`;
};

const isDataNull = (data, key) => {
  return data.every((item) => item[key]?.value === null);
};

const formatValueWithUnits = (key, value) => {
  if (value.includes?.("%")) return value;
  const currencyKeys = ["spend", "cpa", "cpc"];
  const percentKeys = ["cta"];
  if (currencyKeys.includes(key.toLowerCase())) {
    return formatNumberThousandSeparated(value);
  }
  if (percentKeys.includes(key.toLowerCase())) {
    return `${formatNumberThousandSeparatedWithoutCurrency(value)}%`;
  }
  return formatNumberThousandSeparatedWithoutCurrency(value);
};

export const constructChart = (
  data,
  displayKey1,
  displayKey2,
  valueKey1,
  valueKey2,
  isRatio
) => {
  if (isDataNull(data, valueKey1) && isDataNull(data, valueKey2)) {
    return null;
  }
  const sortedData = data.sort(
    (a, b) =>
      new Date(a["job_count_derived_table.event_publisher_date"].value) -
      new Date(b["job_count_derived_table.event_publisher_date"].value)
  );

  let series = null;
  if (!isRatio) {
    series = [
      {
        name: displayKey1,
        type: "column",
        color: "#96A0FF",
        yAxis: 0,
        data: sortedData.map((spend) => ({
          x: Date.parse(
            spend["job_count_derived_table.event_publisher_date"].value
          ),
          y: spend[valueKey1].value || 0,
        })),
      },
      {
        name: displayKey2,
        type: "spline",
        color: "#525DC2",
        yAxis: 1,
        marker: {
          enabled: !!data && data.length === 1,
        },
        data: sortedData.map((job) => ({
          x: Date.parse(
            job["job_count_derived_table.event_publisher_date"].value
          ),
          y:
            (valueKey2.includes("CTA")
              ? Number(job[valueKey2].rendered.split("%")[0])
              : job[valueKey2].value) || 0,
        })),
      },
    ];
  } else {
    series = [
      {
        name: `${displayKey1}/${displayKey2.toLowerCase()} ratio`,
        type: "area",
        lineWidth: 3,
        marker: {
          enabled: !!data && data.length === 1,
        },
        fillColor: "rgba(198, 208, 255, 0.3)",
        data: sortedData.map((job) => ({
          x: Date.parse(
            job["job_count_derived_table.event_publisher_date"].value
          ),
          y:
            job[valueKey1].value && job[valueKey2].value
              ? job[valueKey1].value /
              (valueKey2.includes("CTA")
                ? Number(job[valueKey2].rendered.split("%")[0])
                : job[valueKey2].value)
              : 0,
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
        const value2 =
          sortedData.find(
            (item) =>
              Date.parse(
                item["job_count_derived_table.event_publisher_date"].value
              ) === this.x
          )[key][key.includes("CTA") ? "rendered" : "value"] || 0;
        const seriesValue1 = key === valueKey2 ? value1 : value2;
        const seriesValue2 = key === valueKey1 ? value1 : value2;

        const multiSeriesList = [
          {
            label: displayKey1,
            value: formatValueWithUnits(displayKey1, seriesValue1),
          },
          {
            label: displayKey2,
            value: formatValueWithUnits(displayKey2, seriesValue2),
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
            const d = new Date(this.value);
            const month = d.toLocaleDateString("en-US", { month: "short" });
            return `${d.getDate()} ${month}`;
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
          text: displayKey1,
          enabled: !isRatio
        },
      },
      {
        title: {
          text: displayKey2,
          enabled: !isRatio
        },
        labels: {
          style: {
            color: "#777777",
          },
        },
        opposite: true,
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
