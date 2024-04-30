export const parseData = (data, config) => {
  const dataToParse = data[0];

  return config.dataMap.map((dataObj) => ({
    label: dataObj.label,
    value: dataToParse[dataObj.dataTargetKey][dataObj.dataValueKey],
  }));
};
