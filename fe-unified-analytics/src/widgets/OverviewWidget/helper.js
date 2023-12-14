import {
  CURRENCY_KEYS,
  CURRENCY_KEY_TO_SIGN_MAP,
  CURRENCY_SIGN_TO_KEY_MAP,
} from "../../constants/AppConstants";
import { getIconUrl } from "../../constants/ApiRoutes";
import { formatUAData } from "../../utils/helpers";

const getConvertedObject = (obj) => {
  const convertedObject = {};

  for (const key in obj) {
    if (key.endsWith("_converted")) {
      const originalKey = key.replace("_converted", "");
      const originalValue = obj[key];

      convertedObject[originalKey] = {
        value: originalValue.value,
        rendered: originalValue.rendered,
      };
    }
  }
  return convertedObject;
};

const getCurrencySign = (data) => {
  for (const key in data) {
    if (key.includes("currency")) {
      return data[key].value;
    }
  }
  return CURRENCY_KEY_TO_SIGN_MAP[CURRENCY_KEYS.DOLLAR];
};

const getCurrencyKey = (data) => {
  if (!data) {
    return CURRENCY_KEYS.DOLLAR;
  }

  for (const key in data) {
    if (key.endsWith("currency") && data[key].value) {
      return CURRENCY_SIGN_TO_KEY_MAP[data[key].value];
    }
  }
  return CURRENCY_KEYS.DOLLAR;
};

const convertNegativePercentageToPositive = (percentage) =>
  percentage.replace("-", "");

const getCurrencySignForBudgetLine = (currencySign) => {
  if (currencySign.toLowerCase() === "chf") return `${currencySign} `;
  return currencySign;
};

export const parseOverviewData = (data) => {
  const parsedData = [];
  const currencySign = getCurrencySign(data);
  const currencyKey = getCurrencyKey(data);
  const convertedObj = getConvertedObject(data);
  for (const [key, value] of Object.entries(convertedObj)) {
    const displayKey = key.split(".")[1];
    const overviewObj = {
      title: displayKey,
      value: formatUAData({
        column: displayKey,
        value: value.value,
        currency: currencyKey,
        minDecimalNo: 2,
      }),
      unit: !!value.value ? getCurrencySignForBudgetLine(currencySign) : "",
    };
    const diffObjKey = displayKey + "_converted_diff";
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
