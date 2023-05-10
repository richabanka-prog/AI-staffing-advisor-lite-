import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../components/common/ChartTooltip";
import {
  formatNumber,
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
} from "../../utils/helpers";
import { Circle } from "./styles";
const colors = [
  "#64B4F6",
  "#5C6BC0",
  "#4DCFE1",
  "#7FC485",
  "#9FA6B2",
  "#96A0FF",
];

export const parseData = (data, sortKey) => {
  const publisherData = [];
  data.sort((a, b) => b[sortKey].value - a[sortKey].value);
  if (data.length <= 5) {
    data.forEach((pub) => {
      if (!!pub["view_combined_event.final_publisher_name"].value) {
        publisherData.push({
          "view_combined_event.final_publisher_name":
            pub["view_combined_event.final_publisher_name"].value,
          "view_combined_event.Clicks": pub["view_combined_event.Clicks"].value,
          "view_combined_event.Applies":
            pub["view_combined_event.Applies"].value,
          "view_combined_event.Spend": pub["view_combined_event.Spend"].value,
          "view_combined_event.CPC": pub["view_combined_event.CPC"].value,
          "view_combined_event.CTA": pub["view_combined_event.CTA"].value,
          "view_combined_event.CPA": pub["view_combined_event.CPA"].value,
        });
      }
    });
  } else {
    for (let i = 0; i < 4; i++) {
      if (data[i]["view_combined_event.final_publisher_name"].value) {
        publisherData.push({
          "view_combined_event.final_publisher_name":
            data[i]["view_combined_event.final_publisher_name"].value,
          "view_combined_event.Clicks":
            data[i]["view_combined_event.Clicks"].value,
          "view_combined_event.Applies":
            data[i]["view_combined_event.Applies"].value,
          "view_combined_event.Spend":
            data[i]["view_combined_event.Spend"].value,
          "view_combined_event.CPC": data[i]["view_combined_event.CPC"].value,
          "view_combined_event.CTA": data[i]["view_combined_event.CTA"].value,
          "view_combined_event.CPA": data[i]["view_combined_event.CPA"].value,
        });
      }
    }
    const entry = {
      "view_combined_event.final_publisher_name": "Others",
      "view_combined_event.Clicks": 0,
      "view_combined_event.Applies": 0,
      "view_combined_event.Spend": 0,
      "view_combined_event.CPC": 0,
      "view_combined_event.CTA": 0,
      "view_combined_event.CPA": 0,
    };
    for (let i = 4; i < data.length; i++) {
      entry["view_combined_event.Clicks"] +=
        data[i]["view_combined_event.Clicks"].value;
      entry["view_combined_event.Applies"] +=
        data[i]["view_combined_event.Applies"].value;
      entry["view_combined_event.Spend"] +=
        data[i]["view_combined_event.Spend"].value;
      entry["view_combined_event.CPC"] +=
        data[i]["view_combined_event.CPC"].value;
      entry["view_combined_event.CTA"] +=
        data[i]["view_combined_event.CTA"].value;
      entry["view_combined_event.CPA"] +=
        data[i]["view_combined_event.CPA"].value;
    }
    publisherData.push(entry);
  }
  return publisherData;
};

export const getLegends = (data, nameKey, valueKey) => {
  return data
    .filter(pub => !!pub[valueKey])
    .map((pub, i) => ({
      name: pub[nameKey],
      color: colors[i],
    }));
};

const getCircleText = (item, key) => {
  if (key.includes("CPA") || key.includes("CPC")) {
    return formatNumberThousandSeparated(item);
  }

  if (key.includes("CTA")) {
    return `${formatNumberThousandSeparatedWithoutCurrency(item)}%`
  }

  return formatNumberThousandSeparatedWithoutCurrency(item);
};

export const generateCircles = (data, key) => {
  const sorted = data.sort((a, b) => a[key] - b[key])
  const min = sorted[0][key] || 0;
  const max = sorted[sorted.length - 1][key] || 0;
  const chunk = (max - min) / 5;
  return Array.from({ length: 5 })
    .map((_, index) => (
      <Circle
        key={index}
        text={getCircleText(index * chunk, key)}
        style={{
          height: `${(index + 1) * 50}px`,
          width: `${(index + 1) * 50}px`,
        }}
      />
    ));
};

const formatValueWithUnits = (key, value) => {
  const currencyKeys = ["spend", "cpa", "cpc"];
  const percentKeys = ["cta"];
  if (currencyKeys.includes(key.toLowerCase())) {
    return formatNumberThousandSeparated(value)
  }
  if (percentKeys.includes(key.toLowerCase())) {
    return `${formatNumberThousandSeparatedWithoutCurrency(value)}%`
  }
  return formatNumberThousandSeparatedWithoutCurrency(value);
}

export const constructChart = (data, x, nameKey1, nameKey2) => {
  if (data.every(item => item[x] === null)) {
    return null;
  }
  const splits = x.split(".");
  const displayKey = splits[splits.length - 1];
  const sortedByKey2 = [...data].sort((a, b) => a[nameKey2] - b[nameKey2])
  const min = sortedByKey2[0][nameKey2] || 0;
  const max = sortedByKey2[sortedByKey2.length - 1][nameKey2] || 0;
  const chunk = (max - min) / 5;
  const circles = Array.from({ length: 5 }).map((_, index) => (index * chunk)).sort((a, b) => b - a)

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
            value: formatValueWithUnits(displayKey, value1)
          },
          {
            label: displayKey2,
            value: formatValueWithUnits(displayKey2, value2),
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
        innerSize: '1%',
        data: data.map((pub, i) => ({
          name: pub[nameKey1],
          y: pub[x],
          z: pub[nameKey2] > 0 ? circles.length - circles.findIndex((item) => pub[nameKey2] > item) : 1,
          color: colors[i],
        })),
      },
    ],
  };
};
