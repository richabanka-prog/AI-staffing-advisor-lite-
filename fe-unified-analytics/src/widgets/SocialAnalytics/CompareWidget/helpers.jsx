import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatUAData, getChartHeight, getCurrencyKey, getYAxisLabel } from "../../../utils/helpers";
import { formatDateWithTimeFilter, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";
import { Legend, LegendLabel } from "./styles";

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
const COLUMN_COLOR = "#6E78D9";
const LINE_COLOR = "#30388D80";

export const TIME_OPTIONS = [
  { key: "Daily", display: "Daily" },
  { key: "Weekly", display: "Weekly" },
  { key: "Monthly", display: "Monthly" }
]

export const getLegendOption = (selectedOptions) => {
  if (!selectedOptions || !Array.isArray(selectedOptions) || selectedOptions.length < 2) {
    return "Please select 2 options";
  }

  const [option1, option2] = selectedOptions;
  const legend1 = option1.display;
  const legend2 = option2.display;

  return (
    <Legend>
      <div>
        <span className="l1" />
        {legend1}
      </div>
      <span>vs</span>
      <div>
        <span className="l2" />
        {legend2}
      </div>
    </Legend>
  );
};

export const getLegend = (key1, key2) => {
  return (
    <Legend space="wide">
      <div>
        <span className="l1" />
        <LegendLabel>{key1}</LegendLabel>
      </div>
      <div>
        <span className="l2" />
        <LegendLabel>{key2}</LegendLabel>
      </div>
    </Legend>
  );
};

const isDataNull = (data, key) => {
  return data.every((item) => item[key] === null);
};

export const constructChart = ({
  data,
  config,
  triggerFilterSelected,
  selectedOption,
  isRatio,
  filters,
  uiConfig,
  timeFilter,
}) => {
  const [valueKey1, valueKey2] = selectedOption.map((option) => option.metricKey);
  const [displayKey1, displayKey2] = selectedOption.map((option) => option.display);

  if (
    (!!valueKey1 && isDataNull(data, valueKey1)) ||
    (!!valueKey2 && isDataNull(data, valueKey2))
  ) {
    return null;
  }

  const xAxisKey = triggerFilterSelected?.xAxisKey || config?.xAxisKey;

  const sortedData = data.sort((a, b) => {
    if (typeof a[xAxisKey] === 'string' && typeof b[xAxisKey] === 'string') {
      return a[xAxisKey].localeCompare(b[xAxisKey]);
    }
    return a[xAxisKey] - b[xAxisKey];
  });

  let series = [];

  if (!isRatio) {
    if (!!displayKey1 && !!valueKey1) {
      series.push({
        name: displayKey1,
        type: "column",
        yAxis: 0,
        data: sortedData.map((item, index) => ({
          y: item[valueKey1] || 0,
          color: config?.multiColor ? COLORS[index % COLORS.length] : COLUMN_COLOR,
          name: item[xAxisKey],
        })),
      });
    }
    if (!!displayKey2 && !!valueKey2) {
      series.push({
        name: displayKey2,
        type: "spline",
        color: LINE_COLOR,
        yAxis: 1,
        marker: {
          enabled: !!data && data.length === 1,
        },
        data: sortedData.map((item) => ({
          y:
            (valueKey2.includes("CTA")
              ? Number(item?.[valueKey2]?.split("%")?.[0])
              : item[valueKey2]) || 0,
          name: item[xAxisKey],
        })),
      });
    }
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
          y:
            item[valueKey1] && item[valueKey2]
              ? item[valueKey1] /
              (valueKey2.includes("CTA")
                ? Number(item[valueKey2].split("%")[0])
                : item[valueKey2])
              : 0,
          name: item[xAxisKey],
        })),
      },
    ];
  }

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      height: getChartHeight(uiConfig?.width, config, 180, 210, 280),
      panning: true,
      panKey: "shift",
      zoomType: "x",
      spacingBottom: !!config?.["xAxisKey"]?.startsWith("source_wise")
        ? 10
        : 15,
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
      shared: true,
      formatter: function () {
        const categoryName = this.point?.category || this.key;
        const value1 = Number(this.y.toFixed(2));

        if (this.series.name.includes("ratio") || !(displayKey2 && valueKey2)) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={categoryName}
              label={this.series.name}
              value={value1.toString()}
            />
          );
        }
        const key = this.series.name === displayKey1 ? valueKey2 : valueKey1;
        const value2 =
          sortedData.find((item) =>
            config?.xAxisKeyType === "date"
              ? Date.parse(item[config?.xAxisKey]) === this.x
              : item[config?.xAxisKey] === this.key
          )[key] || 0;
        const seriesValue1 = key === valueKey2 ? value1 : value2;
        const seriesValue2 = key === valueKey1 ? value1 : value2;

        const multiSeriesList = [
          {
            label: displayKey1,
            value: formatUAData({
              column: displayKey1,
              value: seriesValue1,
              currency: currencyKey,
              type: "standard",
            }),
          },
          {
            label: displayKey2,
            value: formatUAData({
              column: displayKey2,
              value: seriesValue2,
              currency: currencyKey,
              type: "standard",
            }),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedName}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    xAxis: [
      {
        type: "category",
        categories: sortedData.map((item) => item[xAxisKey]),
        tickLength: 0.8,
        labels: {
          style: {
            fontSize: "12px",
            color: "#777777",
          },
        },
        lineColor: "#929AAF",
        lineWidth: 2,
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          text: getYAxisLabel(displayKey1, currencyKey),
          enabled: !isRatio,
        },
        labels: {
          style: {
            color: "#777777",
          },
        },
      },
      ...(!!displayKey2
        ? [
          {
            min: 0,
            title: {
              text: getYAxisLabel(displayKey2, currencyKey),
              enabled: !isRatio,
            },
            labels: {
              style: {
                color: "#777777",
              },
            },
            opposite: true,
          },
        ]
        : []),
    ],
    legend: {
      enabled: false,
    },
    series,
    plotOptions: {
      series: {
        lineWidth: 1,
        borderRadius: {
          radius: 5
        },
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        pointWidth: 15,
      },
    },
  };
};
