import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatNumberThousandSeparated,
  getCurrencyKey,
} from "../../utils/helpers";

const COLORS = [
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
  "#EAD485",
  "#FFC296",
  "#FFA996",
];
const COLUMN_COLOR = "#96A0FF";
const LINE_COLOR = "#525DC2";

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

const formatValueWithUnits = (key, value, currencyKey) => {
  if (value.includes?.("%")) return value;
  const currencyKeys = ["spend", "cpa", "cpc", "cph"];
  const percentKeys = ["cta"];
  if (currencyKeys.includes(key.toLowerCase())) {
    return formatNumberThousandSeparated(value, currencyKey);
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
  isRatio,
  xAxisKey,
  xAxisKeyType,
  multiColor
) => {
  if (isDataNull(data, valueKey1) && isDataNull(data, valueKey2)) {
    return null;
  }
  const sortedData = data.sort((a, b) =>
    xAxisKeyType === "date"
      ? new Date(a[xAxisKey].value) - new Date(b[xAxisKey].value)
      : a[xAxisKey].value - b[xAxisKey].value
  );
  let series = null;
  if (!isRatio) {
    series = [
      {
        name: displayKey1,
        type: "column",
        yAxis: 0,
        data: sortedData.map((item, index) => ({
          ...(xAxisKeyType === "date" && {
            x: Date.parse(item[xAxisKey].value),
          }),
          y: item[valueKey1].value || 0,
          color: multiColor ? COLORS[index % COLORS.length] : COLUMN_COLOR,
          name: item[xAxisKey].value,
        })),
      },
      {
        name: displayKey2,
        type: "spline",
        color: LINE_COLOR,
        yAxis: 1,
        marker: {
          enabled: !!data && data.length === 1,
        },
        data: sortedData.map((item) => ({
          ...(xAxisKeyType === "date" && {
            x: Date.parse(item[xAxisKey].value),
          }),
          y:
            (valueKey2.includes("CTA")
              ? Number(item[valueKey2].rendered.split("%")[0])
              : item[valueKey2].value) || 0,
          name: item[xAxisKey].value,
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
          enabled: !!data && data.length === 1,
        },
        fillColor: "rgba(198, 208, 255, 0.3)",
        data: sortedData.map((item) => ({
          x:
            xAxisKeyType === "date"
              ? Date.parse(item[xAxisKey].value)
              : item[xAxisKey].value,
          y:
            item[valueKey1].value && item[valueKey2].value
              ? item[valueKey1].value /
                (valueKey2.includes("CTA")
                  ? Number(item[valueKey2].rendered.split("%")[0])
                  : item[valueKey2].value)
              : 0,
        })),
      },
    ];
  }

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      height: 250,
      panning: true,
      panKey: "shift",
      zoomType: 'x'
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
        const formattedDate =
          xAxisKeyType === "date" ? formatDate(this.x) : this.key;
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
          sortedData.find((item) =>
            xAxisKeyType === "date"
              ? Date.parse(item[xAxisKey].value) === this.x
              : item[xAxisKey].value === this.key
          )[key][key.includes("CTA") ? "rendered" : "value"] || 0;
        const seriesValue1 = key === valueKey2 ? value1 : value2;
        const seriesValue2 = key === valueKey1 ? value1 : value2;

        const multiSeriesList = [
          {
            label: displayKey1,
            value: formatValueWithUnits(displayKey1, seriesValue1, currencyKey),
          },
          {
            label: displayKey2,
            value: formatValueWithUnits(displayKey2, seriesValue2, currencyKey),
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
        type: xAxisKeyType === "date" ? "datetime" : "category",
        tickLength: 0.8,
        labels: {
          formatter: function () {
            if (xAxisKeyType !== "date") return this.value;
            const d = new Date(this.value);
            const month = d.toLocaleDateString("en-US", { month: "short" });
            return `${d.getDate()} ${month}`;
          },
        },
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          text: displayKey1,
          enabled: !isRatio,
        },
        labels: {
          style: {
            color: "#777777",
          },
        },
      },
      {
        min: 0,
        title: {
          text: displayKey2,
          enabled: !isRatio,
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
        lineWidth: 2,
        borderRadiusTopLeft: "5px",
        borderRadiusTopRight: "5px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        maxPointWidth: 40
      }
    },
  };
};
