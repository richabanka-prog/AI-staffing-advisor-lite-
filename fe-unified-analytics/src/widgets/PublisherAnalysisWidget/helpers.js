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

  return data.every((item) => item[key] === 0 || item[key] === null);
};

export const parseData = (data, sortKey) => {
  const publisherData = [];
  data.sort((a, b) => b[sortKey].value - a[sortKey].value);
  data.forEach((pub) => {
    if (!!pub["publisher_analysis.publisher"].value) {
      publisherData.push({
        "publisher_analysis.publisher":
          pub["publisher_analysis.publisher"].value,
        "publisher_analysis.Clicks": pub["publisher_analysis.Clicks"].value,
        "publisher_analysis.Applies": pub["publisher_analysis.Applies"].value,
        "publisher_analysis.Spend": pub["publisher_analysis.Spend"].value,
        "publisher_analysis.CPC": pub["publisher_analysis.CPC"].value,
        "publisher_analysis.CTA": pub["publisher_analysis.CTA"].value,
        "publisher_analysis.CPA": pub["publisher_analysis.CPA"].value,
      });
    }
  });
  return publisherData;
};

export const getLegends = (data, nameKey, valueKey) => {
  return data
    .filter((pub) => !!pub[valueKey])
    .map((pub, i) => ({
      name: pub[nameKey],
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
  const sorted = data.sort((a, b) => a[key] - b[key]);
  const min = sorted[0][key] || 0;
  const max = sorted[sorted.length - 1][key] || 0;
  const chunk = (max - min) / 5;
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

export const constructChart = (data, x, nameKey1, nameKey2, currencyKey) => {
  if (data.every((item) => item[x] === null)) {
    return null;
  }
  const splits = x.split(".");
  const displayKey = splits[splits.length - 1];
  const sortedByKey2 = [...data].sort((a, b) => a[nameKey2] - b[nameKey2]);
  const min = sortedByKey2[0][nameKey2] || 0;
  const max = sortedByKey2[sortedByKey2.length - 1][nameKey2] || 0;
  const chunk = (max - min) / 5;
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
        const splits = nameKey2.split(".");
        const displayKey2 = splits[splits.length - 1];
        const value1 = this.y;
        const value2 = data.find((item) => item[nameKey1] === name)[nameKey2];

        const series = [
          {
            label: displayKey,
            value: formatValueWithUnits(displayKey, value1, currencyKey),
          },
          {
            label: displayKey2,
            value: formatValueWithUnits(displayKey2, value2, currencyKey),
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
          name: pub[nameKey1],
          y: pub[x],
          z:
            pub[nameKey2] > 0
              ? circles.length -
                circles.findIndex((item) => pub[nameKey2] > item)
              : 1,
          color: COLORS[i],
        })),
      },
    ],
  };
};
