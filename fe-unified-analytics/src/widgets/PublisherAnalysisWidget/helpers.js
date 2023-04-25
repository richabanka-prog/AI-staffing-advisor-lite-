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

export const getLegends = (data, key) => {
  return data.map((pub, i) => ({
    name: pub[key],
    color: colors[i],
  }));
};

export const generateCircles = (data, key) => {
  const sorted = data.sort((a, b) => a[key] - b[key])
  return sorted
    .map((item, index) => (
      <Circle
        key={index}
        text={`$${item[key] ? formatNumber(item[key]) : "0"}`}
        style={{
          height: `${(index + 1) * 50}px`,
          width: `${(index + 1) * 50}px`,
        }}
      />
    ));
};

export const constructChart = (data, x, nameKey1, nameKey2) => {
<<<<<<< HEAD
  if (data.every(item => item[x] === null)) {
    return null;
  }
=======
>>>>>>> f69f48d (Publisher analysis tooltip)
  const splits = x.split(".");
  const displayKey = splits[splits.length - 1];
  const sortedByKey2 = [...data].sort((a, b) => a[nameKey2] - b[nameKey2])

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
<<<<<<< HEAD
      backgroundColor: "rgb(31, 31, 31)",
      formatter: function () {
        const name = this.key;
        const splits = nameKey2.split(".");
        const displayKey2 = splits[splits.length - 1];
        const value1 = this.y;
        const value2 = data.find((item) => item[nameKey1] === name)[nameKey2];

        const currencyKeys = ["spend", "cpa", "cpc"];

        const series = [
          {
            label: displayKey,
            value: currencyKeys.includes(displayKey.toLowerCase())
              ? formatNumberThousandSeparated(value1)
              : formatNumberThousandSeparatedWithoutCurrency(value1),
          },
          {
            label: displayKey2,
            value: currencyKeys.includes(displayKey2.toLowerCase())
              ? formatNumberThousandSeparated(value2)
              : formatNumberThousandSeparatedWithoutCurrency(value2),
          },
        ];
=======
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const name = this.key;
        const splits = nameKey2.split('.')
        const displayKey2 = splits[splits.length - 1]
        const value1 = formatNumberThousandSeparated(this.y);
        const value2 = formatNumberThousandSeparated(data.find(item => item[nameKey1] === name)[nameKey2]);
        const series = [
          {
            label: displayKey,
            value: value1
          },
          {
            label: displayKey2,
            value: value2
          }
        ]
>>>>>>> f69f48d (Publisher analysis tooltip)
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
        data: data.map((pub, i) => ({
          name: pub[nameKey1],
          y: pub[x],
          z: sortedByKey2.findIndex(item => item[nameKey1] === pub[nameKey1]) + 2,
          color: colors[i],
        })),
      },
    ],
  };
};
