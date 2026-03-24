export const validateRiskInsights = (minimumPercentageOfHighRisk) => {
  if (!minimumPercentageOfHighRisk) {
    return {
      id: "minimumPercentageOfHighRisk",
      field: "minimumPercentageOfHighRisk",
      message: "Minimum percentage of high risk orders cannot be empty",
    };
  }
  if (
    parseFloat(minimumPercentageOfHighRisk) > 100 ||
    parseFloat(minimumPercentageOfHighRisk) <= 0
  ) {
    return {
      id: "minimumPercentageOfHighRisk",
      field: "minimumPercentageOfHighRisk",
      message: "Minimum percentage of high risk orders must be between 0 and 100",
    };
  }
  return null;
};
