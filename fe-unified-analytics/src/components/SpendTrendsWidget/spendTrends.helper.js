const getDateString = (dateObj) => {
  const dateString = dateObj?.["Date"]?.["value"];
  return dateString;
};

const getCumulativeSpend = (dateObj) => {
  return dateObj?.["cumulative_spend"]?.["value"];
};

const getLastCurrentSpendIndex = (spendTrendData) => {
  return spendTrendData.findIndex((spendTrendDataObj) => {
    const dateString = spendTrendDataObj?.["Date"]?.["value"];
    const maxDateString = spendTrendDataObj?.["max_date"]?.["value"];

    const date = new Date(dateString);
    const maxDate = new Date(maxDateString);
    return date > maxDate;
  });
};

export const getCurrentSpendData = (spendTrendData) => {
  if (spendTrendData.length === 0) {
    return [];
  }
  const lastCurrentSpendIndex = getLastCurrentSpendIndex(spendTrendData);
  if (lastCurrentSpendIndex === -1) {
    return [];
  }
  const currentSpendData = [];
  for (let index = 0; index <= lastCurrentSpendIndex; index++) {
    const dateString = getDateString(spendTrendData[index]);
    const cumulativeSpend = getCumulativeSpend(spendTrendData[index]);
    currentSpendData.push({ x: Date.parse(dateString), y: cumulativeSpend });
  }
  return currentSpendData;
};

export const getProjectedSpendData = (spendTrendData) => {
  if (spendTrendData.length === 0) {
    return [];
  }
  let lastCurrentSpendIndex = getLastCurrentSpendIndex(spendTrendData);
  lastCurrentSpendIndex =
    lastCurrentSpendIndex === -1 ? 0 : lastCurrentSpendIndex;
  const currentSpendData = [];
  for (
    let index = lastCurrentSpendIndex;
    index < spendTrendData.length;
    index++
  ) {
    const dateString = getDateString(spendTrendData[index]);
    const cumulativeSpend = getCumulativeSpend(spendTrendData[index]);
    currentSpendData.push({ x: Date.parse(dateString), y: cumulativeSpend });
  }
  return currentSpendData;
};

export const getFormattedDate = (epoch) => {
  const formattedDay = new Date(epoch).toLocaleDateString(undefined, {
    day: "numeric",
  });
  const formattedMonth = new Date(epoch).toLocaleDateString(undefined, {
    month: "short",
  });
  const formattedYear = new Date(epoch).toLocaleDateString(undefined, {
    year: "numeric",
  });
  return formattedDay + " " + formattedMonth + ", " + formattedYear;
};

export const getFormattedSpend = (spendAmount) => {
  if (spendAmount === 0) return "0";
  const formatter = Intl.NumberFormat("en", { notation: "compact" });
  const formattedSpend = formatter.format(spendAmount);
  return formattedSpend;
};

export const getBudgetCap = (spendTrendData) => {
  if (spendTrendData.length === 0) return 0;
  const budgetCap = spendTrendData[0]?.["budget_cap"]?.["value"];
  return budgetCap;
};
