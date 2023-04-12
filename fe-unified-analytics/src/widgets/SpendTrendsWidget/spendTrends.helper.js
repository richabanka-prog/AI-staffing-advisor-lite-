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
  // if (spendTrendData.length === 0) {
  //   return [];
  // }
  // const lastCurrentSpendIndex = getLastCurrentSpendIndex(spendTrendData);
  // if (lastCurrentSpendIndex === -1) {
  //   return [];
  // }
  // const currentSpendData = [];
  // for (let index = 0; index <= lastCurrentSpendIndex; index++) {
  //   const dateString = getDateString(spendTrendData[index]);
  //   const cumulativeSpend = getCumulativeSpend(spendTrendData[index]);
  //   currentSpendData.push({ x: Date.parse(dateString), y: cumulativeSpend });
  // }
  // return currentSpendData;
  return spendTrendData.map((spend) => {
    return {
      x: Date.parse(spend['view_combined_event.date'].value),
      y: spend['cumulative_spend'].value
    }
  })
};

export const getProjectedSpendData = (spendTrendData) => {
  // if (spendTrendData.length === 0) {
  //   return [];
  // }
  // let lastCurrentSpendIndex = getLastCurrentSpendIndex(spendTrendData);
  // lastCurrentSpendIndex =
  //   lastCurrentSpendIndex === -1 ? 0 : lastCurrentSpendIndex;
  // const currentSpendData = [];
  // for (
  //   let index = lastCurrentSpendIndex;
  //   index < spendTrendData.length;
  //   index++
  // ) {
  //   const dateString = getDateString(spendTrendData[index]);
  //   const cumulativeSpend = getCumulativeSpend(spendTrendData[index]);
  //   currentSpendData.push({ x: Date.parse(dateString), y: cumulativeSpend });
  // }
  // return currentSpendData;
  const d = new Date(spendTrendData[0]['view_combined_event.date'].value);
  const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  const currentSpend = getCurrentSpendData(spendTrendData);

  return [
    { ...currentSpend[currentSpend.length - 1] },
    {
      x: Date.parse(lastDay),
      y: spendTrendData[0]['projected_spend'].value

    }
  ]
};

export const getFormattedSpend = (spendAmount) => {
  if (spendAmount === 0) return "0";
  const formatter = Intl.NumberFormat("en", { notation: "compact" });
  const formattedSpend = formatter.format(spendAmount);
  return formattedSpend;
};

export const getBudgetCap = (spendTrendData) => {
  if (spendTrendData.length === 0) return 0;
  const budgetCap = spendTrendData[0]?.["budget"]?.["value"];
  return budgetCap;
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
