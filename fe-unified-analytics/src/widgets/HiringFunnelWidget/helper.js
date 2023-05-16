import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";
import {
  formatNumber,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../utils/helpers";

export const parseFunneData = (data) => {
  const parsedData = [];
  for (const [key, value] of Object.entries(data)) {
    const displayKey = key.split(".")[1];
    parsedData.push({
      title: displayKey,
      value: value.value,
    });
  }
  return parsedData;
};

const getDroppedByPercentage = (totalValue, currentValue) => {
  if (currentValue >= totalValue) {
    return "No drop";
  }

  return `${formatNumber(
    ((totalValue - currentValue) / totalValue) * 100
  )}% drop`;
};

export const parseFunnelData = (data) => {
  const event = data[0];
  const clicks = event["view_combined_event.Clicks"].value || 0;
  const apply_start = event["view_combined_event.Apply_Starts"].value || 0;
  const applies = event["view_combined_event.Applies"].value || 0;
  const hires = event["view_combined_event.Hires"].value || 0;
  // const cta = formatNumber(event["view_combined_event.CTA"].value);
  const cta = event["view_combined_event.CTA"].rendered;
  // const ctas = formatNumber(event["view_combined_event.CTAS"].value);
  const ctas = event["view_combined_event.CTAS"].rendered;
  const ath = formatNumber(event["view_combined_event.ath"].value);

  return {
    stats: [
      { title: "Clicks", value: formatNumber(clicks) },
      {
        title: "Apply starts",
        value: formatNumber(apply_start),
        // stat: ctas !== "N/A" ? `${ctas}% CTAS` : "CTAS N/A",
        stat: !!ctas ? getDroppedByPercentage(clicks, apply_start) : "",
      },
      {
        title: "Applies",
        value: formatNumber(applies),
        // stat: cta !== "N/A" ? `${cta}% CTA` : "CTA N/A",
        stat: !!cta ? getDroppedByPercentage(apply_start, applies) : "",
      },
      {
        title: "Hires",
        value: formatNumber(hires),
        stat: ath !== "N/A" ? getDroppedByPercentage(applies, hires) : "",
      },
    ],
    parsedData: { clicks, apply_start, applies, hires },
  };
};

export const constructFunnelChart = (data) => {
  const { clicks, apply_start, applies, hires } = data;

  return {
    chart: {
      height: 320,
      margin: 0,
    },
    title: {
      text: "",
    },
    xAxis: {
      visible: false,
      legend: {
        enabled: false,
      },
    },
    yAxis: {
      visible: false,
      min: 0 - clicks,
      legend: {
        enabled: false,
      },
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={formatNumberThousandSeparatedWithoutCurrency(this.y)}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      areaspline: {
        marker: {
          enabled: false,
        },
      },
    },
    series: [
      {
        type: "areaspline",
        fillColor: "rgba(79, 91, 192, 0.15)",
        color: "#ffffff",
        enableMouseTracking: false,
        data: [
          clicks / 100,
          clicks / 100,
          clicks / 100,
          clicks / 100,
          clicks / 100,
        ],
      },
      {
        type: "areaspline",
        data: [
          {
            y: clicks,
            name: "Clicks",
          },
          {
            y: apply_start,
            name: "Apply starts",
          },
          {
            y: applies,
            name: "Applies",
          },
          {
            y: hires,
            name: "Hires",
          },
          {
            y: hires,
            name: "Hires",
          },
        ],
        zoneAxis: "x",
        zones: [
          {
            value: 1,
            color: "#4f5bc0",
          },
          {
            value: 2,
            color: "#64acf2",
          },
          {
            value: 3,
            color: "#57c2df",
          },
          {
            color: "#86b98f",
          },
        ],
      },
    ],
  };
};

export const isNullData = (data) => {
  if (!data || data.length === 0) {
    return true;
  }
  const event = data[0];
  const funnelValues = Object.values(event);

  const allValuesNull = funnelValues.every((funnelValue) => !funnelValue.value);
  console.log("funnelValues", allValuesNull, funnelValues);
  return allValuesNull;
};
