import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from "../../components/common/ChartTooltip";

import { formatUAData } from "../../utils/helpers";

import {
  CURRENCY_KEYS,
  CURRENCY_SIGN_TO_KEY_MAP,
  DEVICE_SIZES_PX,
} from "../../constants/AppConstants";

import { Circle } from "./styles";

const COLORS = ["#5C6BC0", "#64B4F6", "#4DCFE1", "#7FC485", "#9FA6B2"];

export const getCurrencyKey = (data) => {
  if (!data || data.length === 0) {
    return CURRENCY_KEYS.DOLLAR;
  }

  const firstDataObj = data[data.length - 1];

  for (const key in firstDataObj) {
    if (key.endsWith("currency") && firstDataObj[key].value) {
      return CURRENCY_SIGN_TO_KEY_MAP[firstDataObj[key].value];
    }
  }
  return CURRENCY_KEYS.DOLLAR;
};

export const isNullData = (data, key) => {
  if (!data || data.length === 0) {
    return true;
  }

  return data.every(
    (item) => item[key]?.value === 0 || item[key]?.value === null
  );
};

export const parseData = (
  data,
  sortKey,
  config = {},
  initialDropdownSelectedOption
) => {
  if (config?.isInitialDropdown) {
    const initialDropdownSelectedData = data.find(
      (dataObj) =>
        dataObj[config.dimensionKey]?.value === initialDropdownSelectedOption
    );

    const parsedData = config.legends.map((dataObj) => ({
      key: dataObj.key,
      [config.publisherTargetKey]: {
        value: dataObj.name,
      },
      ...initialDropdownSelectedData,
    }));

    return parsedData;
  }

  return data.sort((a, b) => b?.[sortKey]?.value - a?.[sortKey]?.value);
};

export const getLegends = (data, nameKey, valueKey, valueKey2, config) => {
  if (!!config?.isInitialDropdown) {
    return config.legends;
  }

  const sortedByKey2 = [...data].sort(
    (a, b) => b[valueKey2].value - a[valueKey2].value
  );
  return sortedByKey2
    .filter((pub) => !!pub?.[nameKey]?.[valueKey])
    .map((pub, i) => ({
      name: pub[nameKey][valueKey],
      color: COLORS[i],
    }));
};

const getCircleText = (item, key, currencyKey) => {
  return formatUAData({ column: key, value: item, currency: currencyKey });
};

export const generateCircles = (data, key, currencyKey, uiConfig, config) => {
  const maxHeight =
    !!uiConfig && !!uiConfig.width && uiConfig.width < DEVICE_SIZES_PX.MOBILE
      ? 35
      : 50;
  const maxWidth =
    !!uiConfig && !!uiConfig.width && uiConfig.width < DEVICE_SIZES_PX.MOBILE
      ? 35
      : 50;
  if (isNullData(data, key)) {
    return [
      ...Array.from({ length: 5 }).map((_, index) => (
        <Circle
          key={index}
          text={getCircleText(index, key, currencyKey)}
          style={{
            height: `${(index + 1) * maxHeight}px`,
            width: `${(index + 1) * maxWidth}px`,
          }}
        />
      )),
    ];
  }
  const sorted = config?.isInitialDropdown
    ? Object.values(data?.[0]?.[key]).sort((a, b) => a.value - b.value)
    : data.sort((a, b) => a?.[key]?.value - b?.[key]?.value);
  const max = config?.isInitialDropdown
    ? sorted?.[sorted.length - 1]?.value || 0
    : sorted?.[sorted.length - 1]?.[key]?.value || 0;

  const chunk = max / 5;
  return Array.from({ length: 5 }).map((_, index) => (
    <Circle
      key={index}
      text={getCircleText(index * chunk, key, currencyKey)}
      style={{
        height: `${(index + 1) * maxHeight}px`,
        width: `${(index + 1) * maxWidth}px`,
      }}
    />
  ));
};

export const constructChart = (
  config,
  data,
  display1,
  display2,
  valueKey1,
  valueKey2,
  publisherKey,
  currencyKey,
  uiConfig,
  legends
) => {
  if (data.every((item) => item[valueKey1] === null)) {
    return null;
  }

  console.log(display1, display2, valueKey1, valueKey2, publisherKey);

  const sortedByKey2 = config?.isInitialDropdown
    ? Object.values(data?.[0]?.[valueKey2]).sort((a, b) => a.value - b.value)
    : [...data].sort((a, b) => a?.[valueKey2]?.value - b?.[valueKey2]?.value);

  const max = config?.isInitialDropdown
    ? sortedByKey2?.[sortedByKey2.length - 1]?.value || 0
    : sortedByKey2?.[sortedByKey2.length - 1]?.[valueKey2]?.value || 0;
  const chunk = max / 5;
  const circles = Array.from({ length: 5 })
    .map((_, index) => index * chunk)
    .sort((a, b) => b - a);

  const colorsList = !!legends?.length
    ? legends.map((legend) => legend.color)
    : COLORS;

  return {
    chart: {
      type: "variablepie",
      height:
        !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? !config.viewMore
            ? 140
            : 200
          : 300,
      width:
        !!uiConfig &&
        !!uiConfig.width &&
        uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? 250
          : 300,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgb(31, 31, 31)",
      formatter: function () {
        const name = this.key;
        const value1 = this.y;
        const value2 = config?.isInitialDropdown
          ? data?.[0]?.[valueKey2]?.[name]?.value
          : data.find((item) => item[publisherKey].value === name)[valueKey2]
              .value;

        const series = [
          {
            label: display1,
            value: formatUAData({
              column: display1,
              value: value1,
              currency: currencyKey,
              type: "standard",
            }),
          },
          {
            label: display2,
            value: formatUAData({
              column: display2,
              value: value2,
              currency: currencyKey,
              type: "standard",
            }),
          },
        ];
        return renderToStaticMarkup(
          <ChartTooltip title={name} multiSeriesList={series} />
        );
      },
    },
    labels: {
      enabled: false,
    },
    plotOptions: {
      variablepie: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: {
          enabled: false,
        },
        labels: {
          enabled: false,
        },
        slicedOffset: 5,
        startAngle: 120,
      },
    },
    series: [
      {
        zMin: 1,
        name: "Publishers",
        borderWidth: 5,
        minPointSize: 30,
        innerSize: "1%",
        data: data.map((pub, i) => ({
          name: pub?.[publisherKey]?.value,
          y: config?.isInitialDropdown
            ? pub?.[valueKey1]?.[pub[publisherKey]?.value]?.value
            : pub?.[valueKey1]?.value,
          z: config?.isInitialDropdown
            ? pub?.[valueKey2]?.[pub[publisherKey]?.value].value > 0
              ? circles.length -
                circles.findIndex(
                  (item) =>
                    pub?.[valueKey2]?.[pub[publisherKey]?.value].value > item
                )
              : 1
            : pub?.[valueKey2]?.value > 0
            ? circles.length -
              circles.findIndex((item) => pub[valueKey2].value > item)
            : 1,
          color: colorsList[i],
        })),
      },
    ],
  };
};
