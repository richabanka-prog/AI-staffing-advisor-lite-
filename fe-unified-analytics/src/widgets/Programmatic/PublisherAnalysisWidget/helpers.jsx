import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from "../../../components/common/ChartTooltip";

import { Circle } from "./styles";

import { formatUAData, getChartHeight } from "../../../utils/helpers";

import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";


const COLORS = ["#5C6BC0", "#64B4F6", "#4DCFE1", "#7FC485", "#9FA6B2"];

export const isNullData = (data, key) => {
  if (!data || data.length === 0) {
    return true;
  }

  return data.every(
    (item) => item[key] === 0 || item[key] === null
  );
};

export const getInitialDropdownOptions = (data, filters) => {
  if (!data) {
    return [];
  }

  const dimensionOptions = data.map((dataObj) => ({
    label: dataObj[filters?.metric],
    value: dataObj[filters?.metric],
  }));

  return dimensionOptions;
};

export const getInitialDropdownSelectedOptionValue = (data, filters) => {
  if (!data?.length || !filters?.metric) return null

  const initialDropdownOption = data?.[0]?.[filters?.metric];

  return initialDropdownOption;
};

export const normalizeData = (data, config, filters) => {
  if (!data?.length || !config) return []
  if (config?.isInitialDropdown && config?.addTotalRowInData) {
    const entry = data?.find(item => !item?.[filters?.metric])
    const updatedData = [
      {
        ...entry,
        [filters?.metric]: config?.selectAllOptionNames?.[filters?.metric]
      },
      ...data.filter(item => !!item?.[filters?.metric])
    ]
    return updatedData
  }

  return data
};


export const parseData = (
  data,
  sortKey,
  config = {},
  filters,
  initialDropdownSelectedOption
) => {
  if (config?.isInitialDropdown) {
    const initialDropdownSelectedData = data.find(
      (dataObj) =>
        dataObj[filters?.metric] === initialDropdownSelectedOption
    );
    if (!initialDropdownSelectedData) return []

    const parsedData = config.legends.map((dataObj) => ({
      key: dataObj.key,
      [config.publisherKey]: dataObj.name,
      ...initialDropdownSelectedData,
    }));

    return parsedData;
  }

  return data.sort((a, b) => b?.[sortKey] - a?.[sortKey]);
};

export const getLegends = (data, nameKey, valueKey, valueKey2, config) => {
  if (!!config?.isInitialDropdown) {
    return config.legends;
  }


  const sortedByKey2 = [...data].sort((a, b) => b - a);
  return sortedByKey2
    .filter((pub) => !!pub?.[nameKey])
    .map((pub, i) => ({
      name: pub[nameKey],
      color: COLORS[i],
    }));
};

const getCircleText = (item, key, currencyKey) => {
  return formatUAData({ column: key, value: item, currency: currencyKey });
};

export const generateCircles = (data, key, currencyKey, uiConfig, config) => {
  if (!data?.length || !config) return []
  const maxHeight = 35;
  const maxWidth = 35;
  const parsedData = key?.toLocaleLowerCase().includes("cta")
    ? data.map(item => ({ ...item, [key]: typeof (item?.[key]) === "string" && item?.[key]?.includes("%") ? Number(item?.[key]?.split("%")?.[0]) : item?.[key] }))
    : data
  if (isNullData(parsedData, key)) {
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
    ? Object.values(parsedData?.[0]?.[key]).sort((a, b) => a - b)
    : parsedData.sort((a, b) => a?.[key] - b?.[key]);
  const max = config?.isInitialDropdown
    ? sorted?.[sorted.length - 1] || 0
    : sorted?.[sorted.length - 1]?.[key] || 0;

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

  const parsedData = valueKey2?.toLocaleLowerCase().includes("cta")
    ? data.map(item => ({ ...item, [valueKey2]: typeof (item?.[valueKey2]) === "string" && item?.[valueKey2]?.includes("%") ? Number(item?.[valueKey2]?.split("%")?.[0]) : item?.[valueKey2] }))
    : data

  const sortedByKey2 = config?.isInitialDropdown
    ? Object.values(data?.[0]?.[valueKey2]).sort((a, b) => a - b)
    : [...parsedData].sort((a, b) => a?.[valueKey2] - b?.[valueKey2]);

  const max = config?.isInitialDropdown
    ? sortedByKey2?.[sortedByKey2.length - 1] || 0
    : sortedByKey2?.[sortedByKey2.length - 1]?.[valueKey2] || 0;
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
      height: getChartHeight(uiConfig?.width, config, 160, 180, 250),
      width:
        !!uiConfig &&
          !!uiConfig.width &&
          uiConfig.width < DEVICE_SIZES_PX.MOBILE
          ? window.innerHeight / 2
          : 250,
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
          ? data?.[0]?.[valueKey2]?.[name]
          : data.find((item) => item[publisherKey] === name)[valueKey2];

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
        data: parsedData.map((pub, i) => ({
          name: pub?.[publisherKey],
          y: config?.isInitialDropdown
            ? pub?.[valueKey1]?.[pub?.[publisherKey]] || 0
            : pub?.[valueKey1] || 0,
          z: config?.isInitialDropdown
            ? pub?.[valueKey2]?.[pub?.[publisherKey]] > 0
              ? circles.length -
              circles.findIndex(
                (item) =>
                  pub?.[valueKey2]?.[pub?.[publisherKey]] > item
              )
              : 1
            : pub?.[valueKey2] > 0
              ? circles.length -
              circles.findIndex((item) => pub[valueKey2] > item)
              : 1,
          color: colorsList[i],
        })),
      },
    ],
  };
};

export const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

export const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

export const MULTISELECT_DROPDOWN_MENU_STYLE = {
  marginTop: "0",
  zIndex: "3",
  minWidth: "14rem",
  width: "100%"
};

export const MULTISELECT_OPTIONS_CONTAINER_STYLE = {
  maxHeight: "10rem",
};

export const MULTISELECT_DROPDOWN_BUTTON_STYLE = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "1rem",
  backgroundColor: "#ffffff",
  padding: "0.5rem 1rem",
  border: "1px solid rgba(0, 0, 0, 0.12)",
  borderRadius: "0.3rem",
  color: "#374151",
  fontSize: "0.9rem",
  fontWeight: "500",
  cursor: "pointer",
  minWidth: "6rem",
  width: "100%"
};
