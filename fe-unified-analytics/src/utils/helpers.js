export const formatNumber = (num) => {
  if (typeof (num) !== 'number') return 'N/A';
  return Intl.NumberFormat("en", { notation: "compact" }).format(
    num.toFixed(2)
  );
};

export const formatNumberThousandSeparated = (num) => {
  if (typeof (num) !== 'number') return 'N/A';
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
    useGrouping: true,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num);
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

  if (spendAmount === 0) return "0";
  const formattedSpend = formatNumberThousandSeparated(spendAmount);
  return formattedSpend;
};
