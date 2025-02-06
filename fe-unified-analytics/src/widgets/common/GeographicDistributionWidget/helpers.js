import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { isColorAxisRequired, formatUAData, getCurrencyKey, getChartHeight } from "../../../utils/helpers";
import JOVEO_COUNTRIES_LIST from "../../../constants/countriesList";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

const MIN_COLOR = "#E8E8E8";

const CUSTOM_MAPS = {
  India:
    "https://code.highcharts.com/mapdata/countries/in/custom/in-all-disputed.topo.json",
  "United Kingdom":
    "https://code.highcharts.com/mapdata/countries/gb/custom/gb-countries.topo.json",
};

export const getBannerText = (data, config, metricFilter, countryFilter) => {
  if (!data?.length || !config || !metricFilter || !countryFilter) return [];
  const countryData = data.filter(
    (item) => item[config.countryTargetKey].value === countryFilter.display
  );
  const current = countryData.filter(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Current")
  if (!current?.length) return ""
  const noLocationData = current.filter(item => !item?.[config.hcTargetKey]?.[config.hcValueKey]);
  const noLocationDataCount = noLocationData.reduce((acc, item) => acc + item?.[metricFilter?.targetKey]?.[metricFilter?.valueKey] || 0, 0);
  if (noLocationDataCount === 0) return "";
  return `There are ${noLocationDataCount} visitors with no location data mapped to them.`
}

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

const parseDataForCountry = (
  data,
  mapData,
  country,
  targetKey,
  valueKey,
  countryKey,
  stateKey,
  hcTargetKey,
  hcValueKey,
  config
) => {
  const geometries = mapData.objects.default.geometries;
  const currentData = config?.prevCurrentTargetKey ? data.filter(item => item?.[config.prevCurrentTargetKey][config.prevCurrentValueKey] === "Current") : data;
  return currentData
    .filter((item) => item?.[countryKey]?.value === country)
    .map((item) => {
      const stateObj = geometries.find(
        (i) =>
          i.properties["woe-name"] === item?.[stateKey]?.value ||
          i.properties["woe-label"] === item?.[stateKey]?.value ||
          i.properties["alt-name"] === item?.[stateKey]?.value ||
          i.properties["name"] === item?.[stateKey]?.value ||
          i.properties["hc-key"] === item?.[hcTargetKey]?.[hcValueKey]
      );
      if (stateObj) {
        return {
          name: item?.[stateKey]?.value,
          code: geometries.find(
            (i) =>
              i.properties["woe-name"] === item?.[stateKey]?.value ||
              i.properties["woe-label"] === item?.[stateKey]?.value ||
              i.properties["alt-name"] === item?.[stateKey]?.value ||
              i.properties["name"] === item?.[stateKey]?.value ||
              i.properties["hc-key"] === item?.[hcTargetKey]?.[hcValueKey]
          ).properties["hc-key"],
          value: item?.[targetKey]?.[valueKey],
          color: item?.[targetKey]?.[valueKey] === 0 ? MIN_COLOR : "",
        };
      }
      console.log("state error", item?.[stateKey]?.value);
      return {};
    });
};

export const constructDemographicChart = async (
  data,
  country,
  targetKey,
  valueKey,
  displayKey,
  countryKey,
  stateKey,
  hcTargetKey,
  hcValueKey,
  uiConfig,
  config
) => {
  const isValid =
    !!data?.length &&
    !!country &&
    !!targetKey &&
    !!valueKey &&
    !!displayKey &&
    !!countryKey &&
    !!stateKey;
  if (!isValid) {
    return null;
  }

  const countryTopoJsonLink = getCountryTopoJsonLink(country);

  const mapData = await fetch(countryTopoJsonLink).then((response) =>
    response.json()
  );
  const demographicData = parseDataForCountry(
    data,
    mapData,
    country,
    targetKey,
    valueKey,
    countryKey,
    stateKey,
    hcTargetKey,
    hcValueKey,
    config
  );

  const colorAxisRequired = isColorAxisRequired(demographicData);

  const getChartWidth = (screenWidth, config, defaultWidthMobile, defaultWidthTablet, defaultWidth) => {
    if (screenWidth) {
      if (screenWidth < DEVICE_SIZES_PX.MOBILE)
        return config?.chartWidthMobile || defaultWidthMobile;
      if (screenWidth < DEVICE_SIZES_PX.TABLET)
        return config?.chartWidth || defaultWidthTablet;
      if (screenWidth < 1600) {
        return 500;
      }
      return config?.chartWidth || defaultWidth;
    }
    return defaultWidth;
  }

  const currencyKey = getCurrencyKey(data);
  return {
    chart: {
      map: mapData,
      // height: uiConfig?.width < DEVICE_SIZES_PX.DESKTOP ? (12 / 16 * 100) + '%' : (9 / 16 * 100) + '%',
      height: getChartHeight(uiConfig?.width, config, 220, 240, 320),
      width: getChartWidth(uiConfig?.width, config, 300, 300, 600),
      // height: getChartHeight(uiConfig?.width, config, 220, 240, 320),
      spacing:
        !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.TABLET
          ? [10, 32, 0, 32]
          : [32, 32, 0, 32],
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

    legend: {
      layout: "horizontal",
      borderWidth: 0,
      backgroundColor: "rgba(255,255,255,0.85)",
      floating: true,
      verticalAlign: "bottom",
      y: 0,
      align: "center",
      x: -22,
    },

    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = formatUAData({
          value: this.point.value,
          currency: currencyKey,
          column: displayKey,
          type: "standard",
        });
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
          return formatUAData({
            value: this.value,
            currency: currencyKey,
            column: displayKey,
            type: "compact",
            minDecimalNo: 0,
            maxDecimal: 0,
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
      const countryValue = curr[countryKey]?.value;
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