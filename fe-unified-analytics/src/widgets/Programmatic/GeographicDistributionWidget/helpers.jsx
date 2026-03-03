import React from "react";
import Highcharts from "highcharts";
import HSMap from "highcharts/modules/map";
import { renderToStaticMarkup } from "react-dom/server";

import { isColorAxisRequired, formatUAData, getChartHeight, getCurrencyKey } from "../../../utils/helpers";
import ChartTooltip from "../../../components/common/ChartTooltip";
import JOVEO_COUNTRIES_LIST from "../../../constants/countriesList";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

HSMap(Highcharts);

const MIN_COLOR = "#E8E8E8";

const CUSTOM_MAPS = {
  India:
    "https://code.highcharts.com/mapdata/countries/in/custom/in-all-disputed.topo.json",
  "United Kingdom":
    "https://code.highcharts.com/mapdata/countries/gb/custom/gb-countries.topo.json",
};

const getCountryTopoJsonLink = (country) => {
  const countryData = JOVEO_COUNTRIES_LIST.find(
    (countryData) => countryData.name === country
  );

  if (!!CUSTOM_MAPS[country]) {
    return CUSTOM_MAPS[country];
  }

  const countryTopoJsonLink = `https://code.highcharts.com/mapdata/countries/${countryData.code.toLowerCase()}/${countryData.code.toLowerCase()}-all.topo.json`;
  return countryTopoJsonLink;
};

const parseDataForCountry = ({
  data,
  config,
  filter,
  country,
  mapData
}) => {
  const geometries = mapData.objects.default.geometries;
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
          value: item[filter.key],
          color: item[filter.key] === 0 ? MIN_COLOR : "",
        };
      }
      console.log("state error", item[config.stateKey]);
      return {};
    });
};

export const constructDemographicChart = async ({
  data,
  config,
  filter,
  filters,
  country,
  uiConfig,
  containerWidth
}) => {
  if (!data?.length || !config || !country) return null

  const isValid = (() => {
    if (!filter && !filters?.metric) return false
    return true
  })()

  if (!isValid) {
    return null;
  }

  const countryTopoJsonLink = getCountryTopoJsonLink(country);

  let mapData = null

  try {
    const highchartsMapData = await fetch(countryTopoJsonLink)
    mapData = await highchartsMapData.json()
  } catch (error) {
    console.error("Error fetching map data", error)
    const countryData = JOVEO_COUNTRIES_LIST.find(
      (countryData) => countryData.name === country
    );

    if (!!CUSTOM_MAPS[country]) {
      mapData = await fetch(CUSTOM_MAPS[country]).then((response) => response.json())
    }
    mapData = await fetch(`/maps/${countryData.code.toLowerCase()}-all.topo.json`).then((response) => response.json())
  }
  const filterToApply = filters?.metric ? { key: filters.metric, display: filters.metric } : filter
  const demographicData = parseDataForCountry({
    data, config, filter: filterToApply, country, mapData
  });

  const colorAxisRequired = isColorAxisRequired(demographicData);

  const currencyKey = getCurrencyKey(data);

  const getColorAxisConfig = () => {
    if (!!config?.viewMore) {
      return {
        align:
          !config?.viewMore &&
            !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.MOBILE
            ? "center"
            : !!uiConfig &&
              !!uiConfig.width &&
              uiConfig.width < DEVICE_SIZES_PX.MOBILE
              ? "center"
              : "left",
        x: -22,
      };
    }
    return {
      align:
        !config?.viewMore &&
          !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? "center"
          : !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.MOBILE &&
            !!config?.viewMore
            ? "center"
            : "left",
    };
  };

  // const width = (() => {
  //   if (containerWidth > 830) {
  //     return containerWidth * 0.66
  //   }
  //   return containerWidth * 0.5
  // })()

  return {
    chart: {
      map: mapData,
      // width,
      height: getChartHeight(uiConfig?.width, config, 190, 240, 320),
      spacing:
        !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.TABLET
          ? [10, 32, 0, 32]
          : [32, 32, 0, 32],
      zoomType: "null",
      marginBottom: 50,
      width: config?.width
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
      ...getColorAxisConfig(),
    },

    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = formatUAData({
          value: this.point.value,
          currency: currencyKey,
          column: filterToApply.display,
          type: "standard",
        });
        return renderToStaticMarkup(
          <ChartTooltip title={this.key} label={filterToApply.display} value={value} />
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
          return formatUAData({
            value: this.value,
            currency: currencyKey,
            column: filterToApply.display,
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

export const getCountriesList = (data, countryKey) => {
  if (!data || data.length === 0 || !countryKey) {
    return [];
  }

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
    const country = countriesList.find(country => country.display === filters.defaultCountry)
    if (!!country) return country
  }

  const usOption = countriesList.find(
    (country) => country.display === "United States"
  );

  if (!usOption) {
    return countriesList[0];
  }
  return usOption;
};
