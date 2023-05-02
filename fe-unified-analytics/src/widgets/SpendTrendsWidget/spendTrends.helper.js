import { formatNumberThousandSeparated } from "../../utils/helpers";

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
  if (!spendTrendData?.length) return [];
  const currentData = [];

  for (let i = 0; i < spendTrendData.length; i++) {
    if (spendTrendData[i]["date_difference"].value !== 0) {
      currentData.push({
        x: Date.parse(spendTrendData[i]["view_combined_event.date"].value),
        y: spendTrendData[i]["final_spend_calc"].value,
      });
      break;
    }
    currentData.push({
      x: Date.parse(spendTrendData[i]["view_combined_event.date"].value),
      y: spendTrendData[i]["final_spend_calc"].value,
    });
  }
  return currentData;
};

export const getProjectedSpendData = (spendTrendData) => {
  if (!spendTrendData?.length) return [];

  const projectedData = [];
  const lastIndex = spendTrendData.findIndex(
    (item) => item["date_difference"].value !== 0
  );

  if (lastIndex === -1) {
    return projectedData;
  }
  for (let i = lastIndex; i < spendTrendData.length; i++) {
    projectedData.push({
      x: Date.parse(spendTrendData[i]["view_combined_event.date"].value),
      y: spendTrendData[i]["final_spend_calc"].value,
    });
  }
  return projectedData;
};

export const getBudgetCap = (spendTrendData) => {
  if (!spendTrendData?.length) return 0;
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
