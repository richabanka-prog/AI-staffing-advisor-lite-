import React from "react";

export const LEGENDS = [
  { name: "Active", type: "success" },
  { name: "Pause", type: "info" }
]

export const parseData = (data, config, filter) => {
  if (!data?.length || !config) return null;

  const colors = config.colors;

  if (!!config.dataMap?.length) {
    const dataToParse = data?.[0];

    if (!dataToParse) {
      return null;
    }

    return config.dataMap.map((item, index) => ({
      name: item.label,
      value: dataToParse[item.dataTargetKey][item.dataValueKey],
      color: colors[index],
    }));
  }

  if (
    (!!filter &&
      !!Object.keys(filter)?.length &&
      !!config?.isTriggerLocalFilterRequired) ||
    !filter
  ) {
    return data.map((item, index) => ({
      name: item?.[config?.labelTargetKey]?.[config?.labelValueKey],
      value: item?.[config?.valueTargetKey]?.[config?.valueValueKey],
      color: config?.colors?.[index],
    }));
  }

  return data.map((item, index) => ({
    name: item?.[config?.labelTargetKey]?.[config?.labelValueKey],
    value: item?.[filter?.targetKey]?.[filter?.valueKey],
    color: config?.colors?.[index],
  }));
};
