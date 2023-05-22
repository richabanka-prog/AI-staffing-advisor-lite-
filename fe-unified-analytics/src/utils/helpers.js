export const formatNumber = (num) => {
  if (typeof num !== "number") return "N/A";
  return Intl.NumberFormat("en", { notation: "compact" }).format(
    num.toFixed(2)
  );
};

export const formatNumberThousandSeparated = (num) => {
  if (typeof num !== "number") return "N/A";
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num);
};

export const formatNumberThousandSeparatedWithoutCurrency = (num) => {
  const options = {
    maximumFractionDigits: 2,
    useGrouping: true,
  };
  const formattedNumber = num.toLocaleString(undefined, options);
  return formattedNumber;
};

export const getFormattedDate = (date) => {
  const formattedDay = new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
  });
  const formattedMonth = new Date(date).toLocaleDateString(undefined, {
    month: "short",
  });
  const formattedYear = new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
  });
  return formattedDay + " " + formattedMonth + ", " + formattedYear;
};

export const getFormattedSpend = (spendAmount) => {
  if (spendAmount === null || spendAmount === undefined || spendAmount === "")
    return "N/A";

  const formattedSpend = formatNumberThousandSeparated(spendAmount);
  return formattedSpend;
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
