import React from "react";
import Highcharts from "highcharts";
import HSMap from "highcharts/modules/map";
import { renderToStaticMarkup } from "react-dom/server";

import {
  getFormattedSpend,
  formatNumberThousandSeparatedWithoutCurrency,
  formatNumber,
  isColorAxisRequired,
} from "../../utils/helpers";
import ChartTooltip from "../../components/common/ChartTooltip";

HSMap(Highcharts);

const MIN_COLOR = "#E8E8E8";

const COUNTRY_TOPO_JSON_ENUM = {
  "United States":
    "https://code.highcharts.com/mapdata/countries/us/us-all.topo.json",
  "United Kingdom":
    "https://code.highcharts.com/mapdata/countries/gb/gb-all.topo.json",
  Canada: "https://code.highcharts.com/mapdata/countries/ca/ca-all.topo.json",
  "Puerto Rico":
    "https://code.highcharts.com/mapdata/countries/pr/pr-all.topo.json",
  Kuwait: "https://code.highcharts.com/mapdata/countries/kw/kw-all.topo.json",
  Australia:
    "https://code.highcharts.com/mapdata/countries/au/au-all.topo.json",
  China: "https://code.highcharts.com/mapdata/countries/cn/cn-all.topo.json",
  "United Arab Emirates":
    "https://code.highcharts.com/mapdata/countries/ae/ae-all.topo.json",
  Germany: "https://code.highcharts.com/mapdata/countries/de/de-all.topo.json",
  Czechia: "https://code.highcharts.com/mapdata/countries/cz/cz-all.topo.json",
};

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
          color: item[key].value === 0 ? MIN_COLOR : "",
        };
      }
      console.log("state error", item["loc_normalisation.joveo_state"].value);
      return {};
    });
};

const CURRENCY_KEYS = ["Spend"];

const getColorAxisLabelPrefix = (displayKey) => {
  if (CURRENCY_KEYS.includes(displayKey)) return "$";

  return "";
};

export const constructDemographicChart = async (data, country, key) => {
  const splits = key.split(".");
  const displayKey = splits[splits.length - 1];

  if (!country) {
    return null;
  }

  const countryTopoJsonLink = COUNTRY_TOPO_JSON_ENUM[country];

  const mapData = await fetch(countryTopoJsonLink).then((response) =>
    response.json()
  );
  const demographicData = parseDataForCountry(data, mapData, country, key);

  const colorAxisRequired = isColorAxisRequired(demographicData);

  return {
    chart: {
      map: mapData,
      height: 350,
      spacing: [32, 32, 0, 32],
      zoomType: "null",
      marginBottom: 50,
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
      layout: "horizontal",
      borderWidth: 0,
      backgroundColor: "rgba(255,255,255,0.85)",
      floating: true,
      verticalAlign: "bottom",
      y: 0,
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
      stops: [
        [0, "#E8E8E8"],
        [0.25, "#CED5FF"],
        [0.5, "#9FAEFF"],
        [0.75, "#6C7FEE"],
        [1, "#485ABB"],
      ],
      tickAmount: 3,
      min: 0,
      visible: colorAxisRequired,
      labels: {
        formatter: function () {
          if (!Number.isInteger(this.value)) {
            return "";
          }

          return `${getColorAxisLabelPrefix(displayKey)}${formatNumber(
            this.value
          )}`;
        },
      },
    },

    plotOptions: {
      mapline: {
        showInLegend: false,
        enableMouseTracking: false,
      },
      series: {
        states: {
          hover: {
            color: {},
          },
        },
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
            borderColor: "gray",
            borderWidth: 1,
          },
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

export const getCountriesList = (data) => {
  if (!data || data.length === 0) {
    return [];
  }

  const countriesList = data
    .reduce((acc, curr) => {
      const countryValue = curr["loc_normalisation.joveo_country"].value;
      if (!!countryValue && !acc.includes(countryValue)) {
        acc.push(countryValue);
      }
      return acc;
    }, [])
    .map((country) => ({
      key: country.split(" ").join("_"),
      display: country,
    }));

  return countriesList;
};

export const getDefaultCountry = (countriesList) => {
  if (!countriesList || countriesList.length === 0) {
    return "";
  }

  const usOption = countriesList.find(
    (country) => country.display === "United States"
  );

  if (!usOption) {
    return countriesList[0];
  }
  return usOption;
};
