import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";
import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../utils/helpers";
import { Circle } from "./styles";

const COLORS = ["#5C6BC0", "#64B4F6", "#4DCFE1", "#7FC485", "#9FA6B2"];

export const isNullData = (data, key) => {
  if (!data || data.length === 0) {
    return true;
  }

  return data.every(
    (item) => item[key].value === 0 || item[key].value === null
  );
};

export const parseData = (
  data,
  sortKey,
  config = {},
  initialDropdownSelectedOption
) => {
  if (config?.isInitialDropdown) {
    console.log(
      "initialDropdownSelectedOption.display",
      initialDropdownSelectedOption
    );

    const initialDropdownSelectedData = data.find(
      (dataObj) =>
        dataObj[config.dimensionKey]?.value ===
        initialDropdownSelectedOption.display
    );

    const parsedData = config.legends.map((dataObj) => ({
      key: dataObj.key,
      [config.publisherTargetKey]: {
        value: dataObj.name,
      },
      dimensionValue: initialDropdownSelectedData?.[dataObj.key],
      ...initialDropdownSelectedData,
    }));

    console.log("parsedData", parsedData);

    return parsedData;
  }

  console.log("data sortKey", data, sortKey);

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
  if (key.includes("CPA") || key.includes("CPC")) {
    return formatNumberThousandSeparated(item, currencyKey);
  }

  if (key.includes("CTA")) {
    return `${formatNumberThousandSeparatedWithoutCurrency(item)}%`;
  }

  return formatNumberThousandSeparatedWithoutCurrency(item);
};

export const generateCircles = (data, key, currencyKey) => {
  console.log("data, key, currencyKey", data, key, currencyKey);

  if (isNullData(data, key)) {
    return [
      ...Array.from({ length: 5 }).map((_, index) => (
        <Circle
          key={index}
          text={getCircleText(index, key, currencyKey)}
          style={{
            height: `${(index + 1) * 50}px`,
            width: `${(index + 1) * 50}px`,
          }}
        />
      )),
    ];
  }
  const sorted = data.sort((a, b) => a?.[key]?.value - b?.[key]?.value);
  const max = sorted?.[sorted.length - 1]?.[key]?.value || 0;
  const chunk = max / 5;
  return Array.from({ length: 5 }).map((_, index) => (
    <Circle
      key={index}
      text={getCircleText(index * chunk, key, currencyKey)}
      style={{
        height: `${(index + 1) * 50}px`,
        width: `${(index + 1) * 50}px`,
      }}
    />
  ));
};

const formatValueWithUnits = (key, value, currencyKey) => {
  const currencyKeys = ["spend", "cpa", "cpc"];
  const percentKeys = ["cta"];
  if (currencyKeys.includes(key.toLowerCase())) {
    return formatNumberThousandSeparated(value, currencyKey);
  }
  if (percentKeys.includes(key.toLowerCase())) {
    return `${formatNumberThousandSeparatedWithoutCurrency(value)}%`;
  }
  return formatNumberThousandSeparatedWithoutCurrency(value);
};

export const constructChart = (
  data,
  display1,
  display2,
  valueKey1,
  valueKey2,
  publisherKey,
  currencyKey
) => {
  if (data.every((item) => item[valueKey1] === null)) {
    return null;
  }

  console.log(
    `data,
  display1,
  display2,
  valueKey1,
  valueKey2,
  publisherKey,
  currencyKey`,
    data,
    display1,
    display2,
    valueKey1,
    valueKey2,
    publisherKey,
    currencyKey
  );

  const sortedByKey2 = [...data].sort(
    (a, b) => a?.[valueKey2]?.value - b?.[valueKey2]?.value
  );
  const max = sortedByKey2[sortedByKey2.length - 1][valueKey2].value || 0;
  const chunk = max / 5;
  const circles = Array.from({ length: 5 })
    .map((_, index) => index * chunk)
    .sort((a, b) => b - a);

  return {
    chart: {
      type: "variablepie",
      height: 300,
      width: 300,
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
        const value2 = data.find((item) => item[publisherKey].value === name)[
          valueKey2
        ].value;

        const series = [
          {
            label: display1,
            value: formatValueWithUnits(display1, value1, currencyKey),
          },
          {
            label: display2,
            value: formatValueWithUnits(display2, value2, currencyKey),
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
          name: pub[publisherKey].value,
          y: pub[valueKey1].value,
          z:
            pub[valueKey2].value > 0
              ? circles.length -
                circles.findIndex((item) => pub[valueKey2].value > item)
              : 1,
          color: COLORS[i],
        })),
      },
    ],
  };
};
