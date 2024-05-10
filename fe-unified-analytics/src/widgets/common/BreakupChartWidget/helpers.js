export const parseData = (data, config) => {
  const dataToParse = data?.[0];

  if (!dataToParse) {
    return null;
  }

  return config.dataMap.map((dataObj) => ({
    label: dataObj.label,
    value: dataToParse[dataObj.dataTargetKey][dataObj.dataValueKey],
  }));
};
