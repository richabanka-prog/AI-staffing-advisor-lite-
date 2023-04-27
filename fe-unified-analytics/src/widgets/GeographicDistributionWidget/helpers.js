import React from "react";
import Highcharts from "highcharts";
import HSMap from "highcharts/modules/map";
import { renderToStaticMarkup } from "react-dom/server";

import {
  getFormattedSpend,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../utils/helpers";
import ChartTooltip from "../../components/common/ChartTooltip";

HSMap(Highcharts);

const parseDataForCountry = (data, mapData, country, key) => {
  const geometries = mapData.objects.default.geometries;
  return data
    .filter((item) => item["loc_normalisation.joveo_country"].value === country)
    .map((item) => {
      const stateObj = geometries.find(
        (i) =>
          i.properties["woe-name"] ===
          item["loc_normalisation.joveo_state"].value
      );
      if (stateObj) {
        return {
          name: item["loc_normalisation.joveo_state"].value,
          code: geometries.find(
            (i) =>
              i.properties["woe-name"] ===
              item["loc_normalisation.joveo_state"].value
          ).properties["hc-key"],
          value: item[key].value,
        };
      }
      console.log("state error", item["loc_normalisation.joveo_state"].value);
      return {};
    });
};

export const constructDemographicChart = async (data, country, key) => {
  const splits = key.split(".");
  const displayKey = splits[splits.length - 1];

  if (!country) {
    return null;
  }
  const mapData = await fetch(
    "https://code.highcharts.com/mapdata/countries/us/us-all.topo.json"
  ).then((response) => response.json());
  const demographicData = parseDataForCountry(data, mapData, country, key);

  return {
    chart: {
      map: mapData,
      height: 300,
      spacing: [32, 32, 0, 32],
      zoomType: "null",
    },
    mapNavigation: {
      enableButtons: true,
      enableDoubleClickZoomTo: false,
      enableMouseWheelZoom: false,
      enableTouchZoom: false,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },

    accessibility: {
      description: "Demo showing a spends per state",
    },

    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value =
          displayKey.toLowerCase() === "spend"
            ? getFormattedSpend(this.point.value)
            : formatNumberThousandSeparatedWithoutCurrency(this.point.value);
        return renderToStaticMarkup(
          <ChartTooltip title={this.key} label={displayKey} value={value} />
        );
      },
    },
    colorAxis: {
      min: 0,
      max: 25,
      tickInterval: 5,
      stops: [
        [0, "#E8E8E8"],
        [0.25, "#CED5FF"],
        [0.5, "#9FAEFF"],
        [0.75, "#6C7FEE"],
        [1, "#485ABB"],
      ],
      labels: {
        format: "{value}%",
      },
    },

    plotOptions: {
      mapline: {
        showInLegend: false,
        enableMouseTracking: false,
      },
    },

    series: [
      {
        data: demographicData,
        joinBy: ["hc-key", "code"],
        name: "Spend per state",
        tooltip: {
          valueSuffix: "%",
        },
        borderWidth: 0.5,
        states: {
          hover: {
            color: "#a4edba",
          },
        },
        colorAxis: {
          // min: 0,
          // max: 25,
          // tickInterval: 5,
          stops: [[0, '#E8E8E8'], [0.25, '#CED5FF'], [0.50, '#9FAEFF'], [0.75, '#6C7FEE'], [1, '#485ABB']],
          labels: {
            format: '{value}%'
          }
        },
        shadow: false,
        accessibility: {
          enabled: false,
        },
      },
      {
        type: "mapline",
        name: "State borders",
        color: "white",
        shadow: false,
        borderWidth: 2,
        accessibility: {
          enabled: false,
        },
      },
    ],
  };
};
