import React from "react";
import Highcharts from "highcharts";
import HSMap from "highcharts/modules/map";
import { renderToStaticMarkup } from "react-dom/server";

import { isColorAxisRequired, formatUAData, getCurrencyKey } from "../../../utils/helpers";
import ChartTooltip from "../../../components/common/ChartTooltip";
import JOVEO_COUNTRIES_LIST from "../../../constants/Countries";

HSMap(Highcharts);

const MIN_COLOR = "#E8E8E8";

const CUSTOM_MAPS = {
  India: {
    local: "/maps/in.json",
    highcharts: "https://code.highcharts.com/mapdata/countries/in/in-all-disputed.topo.json",
  },
  "United Kingdom": {
    local: "/maps/gb.json",
    highcharts: "https://code.highcharts.com/mapdata/countries/gb/gb-countries.topo.json",
  },
};

export const getCountriesList = (data, config) => {
  if (!data?.length || !config) return [];

  const countryKey = config?.countryKey;

  const countriesList = data
    .reduce((acc, curr) => {
      const countryValue = curr[countryKey];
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

export const getDefaultCountry = (countriesList, filters) => {
  if (!countriesList || countriesList.length === 0) {
    return "";
  }

  if (!!filters?.defaultCountry) {
    const country = countriesList.find((country) => country.display === filters.defaultCountry);
    if (!!country) return country;
  }

  const usOption = countriesList.find((country) => country.display === "United States");

  if (!usOption) {
    return countriesList[0];
  }
  return usOption;
};

export const parseRawData = (data, config) => {
  if (!data?.length || !config) return [];
  const filteredData = data.filter((item) => !!item[config.stateKey]);
  if (!config?.parseFromPrevious) return filteredData;
  const currentData = filteredData.filter((item) => item[config?.prevCurrentKey] === "Current");
  return currentData;
};

const getCountryTopoJsonLink = (country) => {
  const countryData = JOVEO_COUNTRIES_LIST.find((countryData) => countryData.name === country);

  // if (!!CUSTOM_MAPS[country]) {
  //   return CUSTOM_MAPS[country];
  // }

  const localCacheLink = !!CUSTOM_MAPS[country]
    ? CUSTOM_MAPS[country].local
    : `/maps/${countryData.code.toLowerCase()}.json`;
  const highchartsLink = `https://code.highcharts.com/mapdata/countries/${countryData.code.toLowerCase()}/${countryData.code.toLowerCase()}-all.topo.json`;
  const countryTopoJsonLink = !!CUSTOM_MAPS[country] ? CUSTOM_MAPS[country] : highchartsLink;
  return {
    local: localCacheLink,
    highcharts: countryTopoJsonLink,
  };
};

const parseDataForCountry = ({ data, config, selection, mapData, filters }) => {
  const geometries = mapData.objects.default.geometries;
  const country = selection?.country?.display;
  const metricKey = !config?.metricKey
    ? selection?.metric?.key || filters?.metric
    : config?.metricKey;
  return data
    .filter((item) => item[config.countryKey] === country)
    .map((item) => {
      const stateObj = geometries.find(
        (i) =>
          i.properties["woe-name"] === item[config.stateKey] ||
          i.properties["woe-label"] === item[config.stateKey] ||
          i.properties["alt-name"] === item[config.stateKey] ||
          i.properties["name"] === item[config.stateKey] ||
          i.properties["hc-key"] === item[config.hcKey]
      );
      if (stateObj) {
        return {
          name: item[config.stateKey],
          code: geometries.find(
            (i) =>
              i.properties["woe-name"] === item[config.stateKey] ||
              i.properties["woe-label"] === item[config.stateKey] ||
              i.properties["alt-name"] === item[config.stateKey] ||
              i.properties["name"] === item[config.stateKey] ||
              i.properties["hc-key"] === item[config.hcKey]
          ).properties["hc-key"],
          value: item[metricKey],
          color: item[metricKey] === 0 ? MIN_COLOR : "",
        };
      }
      console.log("state error", item[config.stateKey]);
      return {};
    });
};

export const constructDemographicChart = async ({ data, config, selection, filters }) => {
  if (!data?.length || !config || !selection?.country) return null;

  const isValid = (() => {
    if (!selection?.metric && !config?.metricKey && !filters?.metric) return false;
    return true;
  })();

  if (!isValid) {
    return null;
  }

  const countryTopoJsonLinks = getCountryTopoJsonLink(selection?.country?.display);

  let mapData = null;

  try {
    const localMapData = await fetch(countryTopoJsonLinks.local);
    mapData = await localMapData.json();
  } catch (error) {
    console.error("Error fetching map data", error);
    const highchartsMapData = await fetch(countryTopoJsonLinks.highcharts);
    mapData = await highchartsMapData.json();
  }

  const demographicData = parseDataForCountry({
    data,
    config,
    selection,
    mapData,
    filters,
  });

  const colorAxisRequired = isColorAxisRequired(demographicData);

  const currencyKey = getCurrencyKey(data);

  return {
    chart: {
      map: mapData,
      width: !!config?.showLegends ? 350 : null,
      height: config?.chartHeight || 340,
      spacing: [32, 32, 0, 32],
      zoomType: "null",
      marginBottom: 50,
    },
    mapNavigation: {
      enableButtons: false,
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
      x: -22,
      align: "left",
    },

    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = formatUAData({
          value: this.point.value,
          currency: currencyKey,
          column: selection?.metric?.display || filters?.metric,
          type: "standard",
        });
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            label={config?.metric || selection?.metric?.display || filters?.metric}
            value={value}
          />
        );
      },
    },
    colorAxis: {
      stops: [
        [0, "#E8E8E8"],
        [0.25, "#9FAEFF"],
        [0.5, "#6C7FEE"],
        [0.75, "#485ABB"],
        [1, "#3F51B5"],
      ],
      tickAmount: 3,
      min: 0,
      visible: colorAxisRequired,
      labels: {
        formatter: function () {
          return formatUAData({
            value: this.value,
            currency: currencyKey,
            column: config?.metric || selection?.metric?.display || filters?.metric,
            type: "compact",
          });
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
        name: config?.metric || selection?.metric?.display,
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

export const getBannerText = ({ data, config, metricFilter, countryFilter }) => {
  if (!data?.length || !config || !metricFilter || !countryFilter) return "";

  const countryData = data.filter((item) => item[config.countryKey] === countryFilter.display);
  const current = countryData.filter((item) => item?.[config.prevCurrentKey] === "Current");
  if (!current?.length) return "";
  const noLocationData = current.filter((item) => !item?.[config.hcKey]);
  const noLocationDataCount = noLocationData.reduce(
    (acc, item) => acc + item?.[metricFilter?.key] || 0,
    0
  );
  if (noLocationDataCount === 0) return "";
  return `There are ${noLocationDataCount} ${metricFilter?.display?.toLocaleLowerCase() || ""} with no location data mapped to them.`;
};
