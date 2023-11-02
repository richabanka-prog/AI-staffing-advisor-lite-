import React from "react";
import Highcharts from "highcharts";
import HSMap from "highcharts/modules/map";
import { renderToStaticMarkup } from "react-dom/server";

import {
  isColorAxisRequired,
  formatUAData,
} from "../../utils/helpers";
import ChartTooltip from "../../components/common/ChartTooltip";
import JOVEO_COUNTRIES_LIST from "../../constants/countriesList";
import { CURRENCY_KEYS } from "../../constants/AppConstants";

HSMap(Highcharts);

const MIN_COLOR = "#E8E8E8";

const CUSTOM_MAPS = {
  "in": "https://code.highcharts.com/mapdata/countries/in/custom/in-all-disputed.topo.json",
  "United Kingdom": "https://code.highcharts.com/mapdata/countries/gb/custom/gb-countries.topo.json"
}

const getCountryTopoJsonLink = (country) => {
  console.log({ country })
  const countryData = JOVEO_COUNTRIES_LIST.find(
    (countryData) => countryData.name === country
  );

  if (!!CUSTOM_MAPS[country]) {
    return CUSTOM_MAPS[country]
  }

  const countryTopoJsonLink = `https://code.highcharts.com/mapdata/countries/${countryData.code.toLowerCase()}/${countryData.code.toLowerCase()}-all.topo.json`;
  return countryTopoJsonLink;
};

const parseDataForCountry = (
  data,
  mapData,
  config
) => {
  const geometries = mapData.objects.default.geometries;
  return data
    .map((item) => {
      const msaName = item[config.stateTargetKey][config.stateValueKey]
      const stateCode = msaName.split(",").pop().trim()
      return { ...item, state: stateCode }
    })
    .map((item) => {
      const stateObj = geometries.find(
        (i) =>
          i.properties["postal-code"] === item.state
        // i.properties["woe-label"] === item[stateKey].value ||
        // i.properties["alt-name"] === item[stateKey].value ||
        // i.properties["hc-key"] === item[hcTargetKey][hcValueKey]
      );
      if (stateObj) {
        return {
          name: item[config.stateTargetKey].value,
          code: geometries.find(
            (i) =>
              // i.properties["woe-name"] === item[stateKey].value ||
              // i.properties["woe-label"] === item[stateKey].value ||
              // i.properties["alt-name"] === item[stateKey].value ||
              // i.properties["hc-key"] ===
              // item[hcTargetKey][hcValueKey]
              i.properties["postal-code"] === item.state
          ).properties["hc-key"],
          value: item[config.metricTargetKey][config.metricValueKey],
          color: item[config.metricTargetKey][config.metricValueKey] === 0 ? MIN_COLOR : "",
        };
      }
      console.log("state error", item[config.stateTargetKey].value);
      return {};
    });
};

export const constructDemographicChart = async (
  data,
  config
) => {
  const isValid =
    !!data?.length &&
    !!config
  if (!isValid) {
    return null;
  }

  const countryTopoJsonLink = getCountryTopoJsonLink("United States");

  const mapData = await fetch(countryTopoJsonLink).then((response) =>
    response.json()
  );
  const demographicData = parseDataForCountry(
    data,
    mapData,
    config
  );

  console.log({ demographicData })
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
  })()

  const getColorAxisConfig = () => {
    // if (isNormalWidget) {
    return {
      align: "left",
      x: -22,
    };
    // }
    // return null;
  };

  return {
    chart: {
      map: mapData,
      height: 340,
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
      ...getColorAxisConfig(),
    },

    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const entry = demographicData.find(item => item.code === this.point["hc-key"])
        const dataEntry = data.find(item => item[config.stateTargetKey][config.stateValueKey] === entry.name)
        console.log({ entry, dataEntry })
        const title = entry.name

        const metrics = config.metrics.map(item => !!dataEntry[item.key] ? ({
          label: item.display,
          value: formatUAData({ column: item.display, value: dataEntry[item.key].value, type: "standard" })
        }) : null).filter(Boolean)
        console.log({ metrics })
        const value = formatUAData({ value: this.point.value, currency: currencyKey, column: "Easy apply", type: "standard" })
        console.log({ key: this })
        return renderToStaticMarkup(
          <ChartTooltip
            title={title}
            multiSeriesList={metrics}
          />
        );

        // const multiSeriesList = [
        //   {
        //     label: displayKey1,
        //     value: formatUAData({ column: displayKey1, value: seriesValue1, currency: currencyKey, type: "standard" }),
        //   },
        //   {
        //     label: displayKey2,
        //     value: formatUAData({ column: displayKey2, value: seriesValue2, currency: currencyKey, type: "standard" }),
        //   },
        // ];

        // return renderToStaticMarkup(
        //   <ChartTooltip
        //     title={formattedDate}
        //     multiSeriesList={multiSeriesList}
        //   />
        // );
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
          return formatUAData({ value: this.value, currency: currencyKey, column: "Easy apply", type: "compact" });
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
