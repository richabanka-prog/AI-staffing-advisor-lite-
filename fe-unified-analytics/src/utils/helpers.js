export const formatNumber = (num) => {
  if (typeof (num) !== 'number') return 'No data';
  return Intl.NumberFormat("en", { notation: "compact" }).format(
    num.toFixed(2)
  );
};

export const formatNumberThousandSeparated = (num) => {
  if (typeof (num) !== 'number') return 'No data';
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
