import { getIconUrl } from "../../constants/ApiRoutes";
import { formatUAData, getCurrencyKey } from "../../utils/helpers";

const getConvertedObject = (obj, suffix) => {
  const convertedObject = {};

  for (const key in obj) {
    if (key.endsWith(suffix)) {
      const originalKey = key.replace(suffix, "");
      const originalValue = obj[key];

      convertedObject[originalKey.split(".")[1]] = {
        value: originalValue.value,
        rendered: originalValue.rendered,
      };
    }
  }
  return convertedObject;
};

const convertNegativePercentageToPositive = (percentage) =>
  percentage.replace("-", "");

export const parseOverviewData = (data, config) => {
  const parsedData = [];
  const currencyKey = getCurrencyKey([data]);
  const convertedObj = getConvertedObject(data, config.valueSuffix);
  for (const [key, value] of Object.entries(convertedObj)) {
    const displayKey = key;
    const overviewObj = {
      title: displayKey,
      value: formatUAData({
        column: displayKey,
        value: value.value,
        currency: currencyKey,
        minDecimalNo: 2,
      })
    };
    const diffObjKey = displayKey + config.diffSuffix;
    const diffObj = data[diffObjKey];

    if (diffObj.value === 0) {
      overviewObj["description"] = "No change from previous period";
    } else if (!!diffObj.value) {
      if (displayKey.includes("Spend")) {
        overviewObj["descriptionImgSrc"] =
          diffObj.value >= 0 ? getIconUrl("greenUp") : getIconUrl("redDown");
        overviewObj["description"] = `${convertNegativePercentageToPositive(
          diffObj.rendered
        )} from previous period `;
      } else {
        overviewObj["descriptionImgSrc"] =
          diffObj.value >= 0 ? getIconUrl("redUp") : getIconUrl("greenDown");
        overviewObj["description"] = `${convertNegativePercentageToPositive(
          diffObj.rendered
        )} from previous period `;
      }
    }
    parsedData.push(overviewObj);
  }
  return parsedData;
};

export const getStats = (data) => {
  if (data.length === 1) {
    return data[0];
  }
  return data[1];
};
