import {
  CURRENCY_KEYS,
  CURRENCY_SIGN_TO_KEY_MAP,
  CURRENCY_SIGNS,
  STRING_SEPARATOR,
  UNITS_CONFIG
} from "../constants/AppConstants";

export const formatNumber = (num) => {
  if (typeof num !== "number") return "N/A";
  return Intl.NumberFormat("en", { notation: "compact" }).format(
    num.toFixed(2)
  );
};

export const formatNumberThousandSeparated = (
  num,
  currency = CURRENCY_KEYS.DOLLAR,
  type = "standard"
) => {
  if (typeof num !== "number") return "N/A";
  const formattedNumber = new Intl.NumberFormat("en", {
    notation: type,
    style: "currency",
    currency,
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num);

  if (currency.toLowerCase() === "cad") {
    return formattedNumber.replace("CA$", "C$");
  }

  if (currency.toLowerCase() === "mxn") {
    return formattedNumber.replace("MX$", "Mex$");
  }

  if (currency.toLowerCase() === "sgd") {
    return formattedNumber.replace("SGD", "S$");
  }

  return formattedNumber;
};

export const formatNumberThousandSeparatedWithoutCurrency = (num, type = "standard") => {
  if (typeof num !== "number") return "N/A";
  const options = {
    notation: type,
    maximumFractionDigits: 2,
    useGrouping: true,
  };
  const formattedNumber = num.toLocaleString(undefined, options);
  return formattedNumber;
};

export const getFormattedDate = (date) => {
  const formattedDay = new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
    timeZone: "UTC",
  });
  const formattedMonth = new Date(date).toLocaleDateString(undefined, {
    month: "short",
    timeZone: "UTC",
  });
  const formattedYear = new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    timeZone: "UTC",
  });
  return formattedDay + " " + formattedMonth + ", " + formattedYear;
};

export const getFormattedAmount = (
  amount,
  currencyKey = CURRENCY_KEYS.DOLLAR
) => {
  if (amount === null || amount === undefined || amount === "") return "N/A";

  const formattedAmount = formatNumberThousandSeparated(amount, currencyKey);
  return formattedAmount;
};

const notNil = (i) => !(typeof i === "undefined" || i === null);

const isArrayEmpty = (arr) => {
  return arr.every((element) => {
    // Check if element is null, undefined, or an empty object
    return (
      element === null ||
      element === undefined ||
      (typeof element === "object" && Object.keys(element).length === 0)
    );
  });
};

export const isColorAxisRequired = (data) => {
  if (data.length === 0) {
    return false;
  }

  if (isArrayEmpty(data)) {
    return false;
  }

  const valuesArray = data
    .map((dataObj) => dataObj.value)
    .filter((value) => notNil(value));

  const maxValue = Math.max(...valuesArray);
  const minValue = Math.min(...valuesArray);

  if (Math.floor(maxValue) === Math.floor(minValue)) {
    return false; // if both max and min values are same, no need for color axis
  }

  return true;
};

export const getCurrencyKey = (data) => {
  if (!data || data.length === 0) {
    return CURRENCY_KEYS.DOLLAR;
  }

  const firstDataObj = data[0];

  for (const key in firstDataObj) {
    if (key.endsWith("currency") && firstDataObj[key].value) {
      return CURRENCY_SIGN_TO_KEY_MAP[firstDataObj[key].value];
    }
  }
  return CURRENCY_KEYS.DOLLAR;
};

const parseCurrency = (symbol) => {
  const sign = [...Object.entries(CURRENCY_SIGNS)].find(([key, value]) => value === symbol)
  const key = CURRENCY_KEYS[sign[0]]
  return key
}

export const formatTableData = (value, currency = "$", column, formatType = "standard") => {
  if (!value && value !== 0) return "-"
  if (typeof value === "string") return value
  if (!column) return value

  const type = UNITS_CONFIG.find(item => column.toLocaleLowerCase().includes(item.name))?.type
  switch (type) {
    case "currency": {
      return formatNumberThousandSeparated(value, parseCurrency(currency), formatType)
    }
    case "percentage": {
      return `${formatNumberThousandSeparatedWithoutCurrency(value, formatType)}%`
    }
    default: {
      return formatNumberThousandSeparatedWithoutCurrency(value, formatType);
    }
  }
}

export const formatUAData = ({ value, currency = "usd", column, placeholder = "N/A", type = "compact" }) => {
  if (!value && value !== 0) return placeholder
  if (typeof value === "string") return value
  if (!column) return value

  const unit = UNITS_CONFIG.find(item => column.toLocaleLowerCase().includes(item.name))?.type
  switch (unit) {
    case "currency": {
      return formatNumberThousandSeparated(value, currency, type)
    }
    case "percentage": {
      return `${formatNumberThousandSeparatedWithoutCurrency(value)}%`
    }
    default: {
      return formatNumberThousandSeparatedWithoutCurrency(value);
    }
  }
}

export const parseFilterExpressions = ({ key, matcher, value }, filterKeyMap) => {
  const filterKey = filterKeyMap.find(item => item.key === key)?.filter
  if (!filterKey) return {}
  const split = value.split(STRING_SEPARATOR)
  switch (matcher) {
    case "is":
      return { [filterKey]: value.replaceAll(STRING_SEPARATOR, ",") }
      break
    case "is not":
      return { [filterKey]: `-${value.replaceAll(STRING_SEPARATOR, ",")}` }
      break
    case "contains":
      return { [filterKey]: split.map(item => `%${item}%`).join(",") }
      break
    case `doesn't contain`:
      return { [filterKey]: split.map(item => `-%${item}%`).join(",") }
      break
    case "starts with":
      return { [filterKey]: split.map(item => `${item}%`).join(",") }
      break
    case "ends with":
      return { [filterKey]: split.map(item => `%${item}`).join(",") }
      break
    default:
      return value

  }
}
