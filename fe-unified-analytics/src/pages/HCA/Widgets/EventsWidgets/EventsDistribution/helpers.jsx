import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import {
  formatNumberThousandSeparatedWithoutCurrency,
  formatUAData,
  getChartHeight,
  getCurrencyKey,
  getYAxisLabel,
} from "../../../../../utils/helpers";
import { CountText, Legend, LegendLabel, SubInnerText } from "./styles";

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

export const getOthers = (data) => {
  const firstSeven = data.slice(0, 10);
  const others = data.slice(10);

    const othersSummary = others.reduce((acc, division) => {
      acc.applications += division.applications;
      acc.rsvps += division.rsvps;
      acc.leads += division.leads;
      acc.hires += division.hires;
      acc.costPerRsvp += division.costPerRsvp;
      acc.costPerLead += division.costPerLead;
      acc.eventsCount += division.eventsCount;
      return acc;
    }, {
      name: "Others",
      applications: 0,
      rsvps: 0,
      leads: 0,
      hires: 0,
      costPerRsvp: 0,
      costPerLead: 0,
      eventsCount: 0
    });
  
    othersSummary.costPerRsvp /= others.length;
    othersSummary.costPerLead /= others.length;
  
  return [...firstSeven, othersSummary];
}

export const getLegendOption = (selectedOptions) => {
  if (
    !selectedOptions ||
    !Array.isArray(selectedOptions) ||
    selectedOptions.length < 2
  ) {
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

export const getLegend = (selected) => {
  const [displayKey1, displayKey2] = selected.map((option) => option.display);

  return (
    <Legend space="wide">
      <div>
        <span className="l1" />
        <LegendLabel>{displayKey1}</LegendLabel>
      </div>
      <div>
        <span className="l2" />
        <LegendLabel>{displayKey2}</LegendLabel>
      </div>
    </Legend>
  );
};

const isDataNull = (data, key) => {
  return data.every((item) => !item[key]);
};

export const normaliseData = ({ data, filters }) => {
  if (!filters?.length) return data;
  if (!filters.find((f) => f?.type === "percentage")) return data;
  const percentageFilters = filters.filter((f) => f?.type === "percentage");
  return data.map((item) => {
    percentageFilters.forEach((filter) => {
      item[`${filter?.key}_converted`] =
        +item[filter?.key]?.split("%")?.[0] || 0;
    });
    return item;
  });
};

export const constructChart = ({
  data,
  config,
  metricFilter,
  isRatio
}) => {
  const [valueKey1, valueKey2] = metricFilter.map((option) => option.value);
  const [displayKey1, displayKey2] = metricFilter.map(
    (option) => option.display
  );

  if (
    !!valueKey1 &&
    isDataNull(data, valueKey1) &&
    !!valueKey2 &&
    isDataNull(data, valueKey2)
  ) {
    return null;
  }

  const xAxisKey = config?.xAxisKey;

  let series = [];

  if (!!displayKey1 && !!valueKey1) {
    series.push({
      name: displayKey1,
      type: "column",
      yAxis: 0,
      data: data.map((item, index) => ({
        y: item[valueKey1] || 0,
        color: COLUMN_COLOR,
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
      data: data.map((item) => {
        return {
          y: item[valueKey2] || 0,
          name: item[xAxisKey],
        };
      }),
    });
  }

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      height: 300,
      width: 600,
      panning: true,
      panKey: "shift",
      zoomType: "x",
      scrollablePlotArea: {
        minWidth: data.length * 150,
        scrollPositionX: 0,
      },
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
          data.find((item) => item[xAxisKey] === this.key)[key] || 0;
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
            title={categoryName}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    xAxis: [
      {
        type: "category",
        categories: data.map((item) => item[xAxisKey]),
        tickLength: 0.8,
        labels: {
          zIndex: 2,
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
        type: "linear",
        title: {
          text: getYAxisLabel(displayKey1, currencyKey),
          enabled: true,
        },
        labels: {
          zIndex: 2,
          style: {
            color: "#777777",
          },
          formatter: function () {
            const val = this.value;
            return formatNumberThousandSeparatedWithoutCurrency(val, "compact");
          },
        },
      },
      ...(!!displayKey2
        ? [
            {
              min: 0,
              type: "linear",
              title: {
                text: getYAxisLabel(displayKey2, currencyKey),
                enabled: true,
              },
              labels: {
                style: {
                  color: "#777777",
                  zIndex: 2,
                },
                formatter: function () {
                  const val = this.value;
                  return formatNumberThousandSeparatedWithoutCurrency(
                    val,
                    "compact"
                  );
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
          radius: 5,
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

export const constructPieChart = ({ data, selectedFilter, config }) => {
   if (!data?.length || !config) return null;
   const colors = config.colors;

   const total = data.reduce((acc, item) => acc + item[config.eventsCountKey], 0);
 
   return {
     chart: {
       type: "pie",
       height: 400,
       width: 600,
      //  spacing: [10, 140, 10, 0],
       spacing: [0, 0, 0, 0],
     },
     credits: {
       enabled: false,
     },
     title: {
       text: null,
     },
     subtitle: {
      useHTML: true,
      text: renderToStaticMarkup(
        <div>
          <SubInnerText>{`Total events`}</SubInnerText>
          <CountText>{formatNumberThousandSeparatedWithoutCurrency(total, "compact")}</CountText>
        </div>),
      floating: true,
      verticalAlign: "middle",
      y: 10,
      style: {
        width: '200px',
        wordWrap: 'break-word',
        overflowWrap: 'break-word'
      }
    },
     tooltip: {
       useHTML: true,
       enabled: true,
       backgroundColor: "rgba(31, 31, 31, 0.9)",
       formatter: function () {
         const name = this.key;
         const value = formatNumberThousandSeparatedWithoutCurrency(this.y, "compact");
         return renderToStaticMarkup(
           <ChartTooltip title={name} value={value} />
         );
       },
     },
     plotOptions: {
       series: {
         dataLabels: [
           {
             enabled: true,
             formatter: function () {
               return `<p style="word-wrap: break-word;">
                         <p style="font-size: 12px; font-weight: 500; color: #777777;">${this.key}</div>
                         <p style="font-size: 12px; font-weight: 500; color: #777777;">(${this.y})</div>
                       </p>`;
             },
           },
         ],
         size: "60%",
         innerSize: "60%",
       },
     },
     series: [{
       name: "Events",
       data: data.map((item) => {
         return {
         name: item[config.xAxisKey],
         y: item[config.eventsCountKey],
         color: colors[data.indexOf(item) % colors.length],
       }
       }),
     }],
   };
 };