import {
  CURRENCY_KEYS,
  CURRENCY_KEY_TO_SIGN_MAP,
} from "../../constants/AppConstants";

export const getCurrentSpendData = (spendTrendData) => {
  if (!spendTrendData?.length) return [];
  const currentData = [];

  for (let i = 0; i < spendTrendData.length; i++) {
    if (spendTrendData[i]["spend_analysis.is_predicted"].value !== 0) {
      currentData.push({
        x: Date.parse(spendTrendData[i]["spend_analysis.date"].value),
        y: spendTrendData[i]["final_spend_calc"].value,
      });
      break;
    }
    currentData.push({
      x: Date.parse(spendTrendData[i]["spend_analysis.date"].value),
      y: spendTrendData[i]["final_spend_calc"].value,
    });
  }
  return currentData;
};

export const getProjectedSpendData = (spendTrendData) => {
  if (!spendTrendData?.length) return [];

  const projectedData = [];
  const lastIndex = spendTrendData.findIndex(
    (item) => item["spend_analysis.is_predicted"].value !== 0
  );

  if (lastIndex === -1) {
    return projectedData;
  }
  for (let i = lastIndex; i < spendTrendData.length; i++) {
    projectedData.push({
      x: Date.parse(spendTrendData[i]["spend_analysis.date"].value),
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

export const getMaxValue = (spendTrendData) => {
  if (!spendTrendData || spendTrendData.length === 0) {
    return 0;
  }

  const valuesList = spendTrendData.map(
    (spendTrendDataObj) => spendTrendDataObj["final_spend_calc"]["value"]
  );
  const maxValue = Math.max(...valuesList);
  return maxValue;
};

export const getCurrencySign = (spendTrendData) => {
  if (!spendTrendData || spendTrendData.length === 0) {
    return CURRENCY_KEY_TO_SIGN_MAP[CURRENCY_KEYS.DOLLAR];
  }

  const spendTrendObj = spendTrendData[0];

  for (const key in spendTrendObj) {
    if (key.endsWith("currency") && spendTrendObj[key].value) {
      return spendTrendObj[key].value;
    }
  }

  return CURRENCY_KEY_TO_SIGN_MAP[CURRENCY_KEYS.DOLLAR];
};
