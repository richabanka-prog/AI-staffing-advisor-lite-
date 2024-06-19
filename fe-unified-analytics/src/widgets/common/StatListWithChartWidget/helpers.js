import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Highcharts from "highcharts";

import {
  convertNegativePercentageToPositive,
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getDateStringFromMonthAndYear,
} from "../../../utils/helpers";
import ChartTooltip from "../../../components/common/ChartTooltip";
import { CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#F57850"],
    [1, "#89CB8C"],
  ],
};

const getDiffIcon = (value) => {
  const numValue = parseFloat(value.replace("%", ""))
  if (numValue > 0) {
    return "greenUp";
  }
  if (numValue < 0) {
    return "redDown";
  }
  return null;
};

const getDescription = (data, config) => {
  if (!!config.descriptionTargetKey) {
    if (!!data?.[config.descriptionTargetKey]?.[config.descriptionValueKey]) {
      return `${convertNegativePercentageToPositive(
        data?.[config.descriptionTargetKey]?.[config.descriptionValueKey]
      ) || ""
        }${config?.descriptionSuffix || ""}`
    }
    return `${config?.descriptionDefaultText || ""}`
  }
  return ""
}

const parseValueType = (data, config) => {
  if (config?.type === "number") {
    return formatNumberThousandSeparatedWithoutCurrency(
      data[config?.countTargetKey]?.[config?.countValueKey]
    )
  }
  if (config?.type === "time") {
    const secondsValue = data[config?.countTargetKey]?.[config?.countValueKey]
    const date = new Date(secondsValue * 1000);
    const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
    return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
  }
  return data[config?.countTargetKey]?.[config?.countValueKey]
}

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;
  let dataObj = null;
  if (!!config?.singleRecord) {
    dataObj = config.recordPosition === "first" ? data?.[0] : data?.at(-1);
  }
  else {
    dataObj = data?.at(-1);
  }
  if (!dataObj) {
    return null;
  }
  const parsedData = config?.dataConfig.map((item) => ({
    title: item?.title || "",
    value: parseValueType(dataObj, item) || "N/A",
    description: getDescription(dataObj, {
      ...item,
      descriptionDefaultText: config.descriptionDefaultText,
      descriptionSuffix: config.descriptionSuffix,
    }),
    icon: item?.icon || "",
    diffIcon:
      !!config.isDiffIconRequired &&
      getDiffIcon(
        dataObj?.[item.descriptionTargetKey]?.[item?.descriptionValueKey]
      ),
  }));
  return parsedData;
};

export const constructChart = (data, config, currencySign) => {
  if (!data?.length || !config) return null;

  return {
    "chart": {
      "type": "spline",
      "height": 70,
      width: 100
    },
    "credits": {
      "enabled": false
    },
    "title": {
      "text": ""
    },
    "yAxis": {
      "title": {
        "enabled": false
      },
      "visible": false,
      "labels": {
        "enabled": false
      }
    },
    "xAxis": [
      {
        "type": "datetime",
        "tickLength": 0.8,
        "labels": {},
        "index": 0,
        "isX": true,
        labels: {
          enabled: false
        }
      }
    ],
    "tooltip": {
      "useHTML": true,
      "backgroundColor": "rgba(31, 31, 31, 0.9)"
    },
    "legend": {
      "enabled": false
    },
    "plotOptions": {
      "spline": {
        "marker": {
          "enabled": false
        }
      },
      "series": {
        "label": {
          "enabled": false
        }
      }
    },
    "series": [
      {
        "name": "Conversion percentage",
        "data": [
          {
            "y": 8,
            "x": 1717200000000
          },
          {
            "y": 8,
            "x": 1717286400000
          },
          {
            "y": 6,
            "x": 1717372800000
          },
          {
            "y": 8,
            "x": 1717459200000
          },
          {
            "y": 5,
            "x": 1717545600000
          },
          {
            "y": 5,
            "x": 1717632000000
          },
          {
            "y": 5,
            "x": 1717718400000
          },
          {
            "y": 5,
            "x": 1717804800000
          },
          {
            "y": 3,
            "x": 1717891200000
          },
          {
            "y": 5,
            "x": 1717977600000
          },
          {
            "y": 5,
            "x": 1718064000000
          },
          {
            "y": 5,
            "x": 1718150400000
          }
        ],
        "color": {
          "linearGradient": {
            "x1": 0,
            "x2": 0,
            "y1": 0,
            "y2": 1
          },
          "stops": [
            [
              0,
              "#89CB8C"
            ],
            [
              1,
              "#F57850"
            ]
          ]
        }
      }
    ]
  }
};

