import {
  CURRENCY_KEYS,
  CURRENCY_KEY_TO_SIGN_MAP,
} from "../../constants/AppConstants";
import { formatNumber } from "../../utils/helpers";

const getConvertedObject = (obj) => {
  const convertedObject = {};

  for (const key in obj) {
    if (key.includes("_converted")) {
      const originalKey = key.replace("_converted", "");
      const originalValue = obj[originalKey];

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

export const parseOverviewData = (data) => {
  const parsedData = [];
  const currencySign = getCurrencySign(data);
  const convertedObj = getConvertedObject(data);
  for (const [key, value] of Object.entries(convertedObj)) {
    const displayKey = key.split(".")[1];
    parsedData.push({
      title: displayKey,
      value: formatNumber(value.value),
      unit: !!value.value ? currencySign : "",
    });
  }
  return parsedData;
};
