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

export const parseFunnelData = (data) => {
  const event = data[0];
  const clicks = event["view_combined_event.Clicks"].value || 0;
  const apply_start = event["view_combined_event.Apply_Starts"].value || 0;
  const applies = event["view_combined_event.Applies"].value || 0;
  const hires = event["view_combined_event.Hires"].value || 0;
  const cta = formatNumber(event["view_combined_event.CTA"].value);
  const ctas = formatNumber(event["view_combined_event.CTAS"].value);
  const ath = formatNumber(event["view_combined_event.ath"].value);

  return {
    stats: [
      { title: "Clicks", value: formatNumber(clicks) },
      {
        title: "Apply Starts",
        value: formatNumber(apply_start),
<<<<<<< HEAD
<<<<<<< HEAD
        stat: ctas !== "N/A" ? `${ctas}% CTAS` : 'CTAS N/A',
      },
      {
        title: "Applies",
        value: formatNumber(applies),
        stat: cta !== "N/A" ? `${cta}% CTA` : 'CTA N/A',
      },
      {
        title: "Hires",
        value: formatNumber(hires),
        stat: ath !== "N/A" ? `${ath}% ATH` : 'ATH N/A',
      },
=======
        stat: ctas !== 'N/A' ? `${ctas}% CTAS` : ctas,
      },
      { title: "Applies", value: formatNumber(applies), stat: cta !== 'N/A' ? `${cta}% CTA` : cta },
      { title: "Hires", value: formatNumber(hires), stat: ath !== 'N/A' ? `${ath}% ath` : ath },
>>>>>>> 05dfa81 (Error handling)
=======
        stat: ctas !== 'No data' ? `${ctas}% CTAS` : ctas,
      },
      { title: "Applies", value: formatNumber(applies), stat: cta !== 'No data' ? `${cta}% CTA` : cta },
      { title: "Hires", value: formatNumber(hires), stat: ath !== 'No data' ? `${ath}% ATH` : ath },
>>>>>>> 3f67c35 (Bug fixes)
    ],
    parsedData: { clicks, apply_start, applies, hires },
  };
};

export const constructFunnelChart = (data) => {
  const { clicks, apply_start, applies, hires } = data;

  return {
    chart: {
<<<<<<< HEAD
<<<<<<< HEAD
      height: 250,
=======
      // height: 200,
>>>>>>> 3f67c35 (Bug fixes)
=======
      height: 250,
>>>>>>> de69368 (Bug fixes)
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
            name: "Apply Starts",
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
