import React from "react";
import Highcharts from "highcharts";
import HSMap from "highcharts/modules/map";
import { renderToStaticMarkup } from "react-dom/server";

import { isColorAxisRequired, formatUAData } from "../../../utils/helpers";
import ChartTooltip from "../../../components/common/ChartTooltip";
import JOVEO_COUNTRIES_LIST from "../../../constants/countriesList";
import { CURRENCY_KEYS, DEVICE_SIZES_PX } from "../../../constants/AppConstants";

HSMap(Highcharts);

const MIN_COLOR = "#E8E8E8";

const CUSTOM_MAPS = {
  India:
    "https://code.highcharts.com/mapdata/countries/in/custom/in-all-disputed.topo.json",
  "United Kingdom":
    "https://code.highcharts.com/mapdata/countries/gb/custom/gb-countries.topo.json",
};

const getCountryTopoJsonLink = (country) => {
  console.log({ country });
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
  hcValueKey
) => {
  const geometries = mapData.objects.default.geometries;
  return data
    .filter((item) => item[countryKey].value === country)
    .map((item) => {
      const stateObj = geometries.find(
        (i) =>
          i.properties["woe-name"] === item[stateKey].value ||
          i.properties["woe-label"] === item[stateKey].value ||
          i.properties["alt-name"] === item[stateKey].value ||
          i.properties["name"] === item[stateKey].value ||
          i.properties["hc-key"] === item[hcTargetKey][hcValueKey]
      );
      if (stateObj) {
        return {
          name: item[stateKey].value,
          code: geometries.find(
            (i) =>
              i.properties["woe-name"] === item[stateKey].value ||
              i.properties["woe-label"] === item[stateKey].value ||
              i.properties["alt-name"] === item[stateKey].value ||
              i.properties["name"] === item[stateKey].value ||
              i.properties["hc-key"] === item[hcTargetKey][hcValueKey]
          ).properties["hc-key"],
          value: item[targetKey][valueKey],
          color: item[targetKey][valueKey] === 0 ? MIN_COLOR : "",
        };
      }
      console.log("state error", item[stateKey].value);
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
  isNormalWidget,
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
    hcValueKey
  );

  const colorAxisRequired = isColorAxisRequired(demographicData);

  const currencyKey = (() => {
    if (!data || data.length === 0) {
      return CURRENCY_KEYS.DOLLAR;
    }

    const firstDataObj = data[0];

    for (const key in firstDataObj) {
      if (key.endsWith("currency") && firstDataObj[key].value) {
        return firstDataObj[key].value;
      }
    }
    return CURRENCY_KEYS.DOLLAR;
  })();

  const getColorAxisConfig = () => {
    if (isNormalWidget) {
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

  return {
    chart: {
      map: mapData,
      width: !!config?.showLegends ? 450 : null,
      height:
        !config?.viewMore &&
          !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 280
          : !!uiConfig &&
            !!uiConfig.width &&
            uiConfig.width < DEVICE_SIZES_PX.MOBILE
            ? 190
            : !!uiConfig &&
              !!uiConfig.width &&
              uiConfig.width < DEVICE_SIZES_PX.TABLET
              ? 240
              : !!config?.showLegends ? 300 : 340,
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
      const countryValue = curr[countryKey].value;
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
