export const validateQuickWinInsights = (quickWins) => {
  const { fillProbabilityRequired, minimumPercentageOfJobs, maximumTimeToFill, allowedRiskLevels } =
    quickWins;
  if (!fillProbabilityRequired) {
    return {
      id: "fillProbabilityRequired",
      field: "fillProbabilityRequired",
      message: "Fill probability value cannot be empty",
    };
  }
  if (parseFloat(fillProbabilityRequired) > 100 || parseFloat(fillProbabilityRequired) <= 0) {
    return {
      id: "fillProbabilityRequired",
      field: "fillProbabilityRequired",
      message: "Fill probability required must be between 0 and 100",
    };
  }
  if (!minimumPercentageOfJobs) {
    return {
      id: "minimumPercentageOfJobs",
      field: "minimumPercentageOfJobs",
      message: "Minimum percentage of orders cannot be empty",
    };
  }
  if (
    !minimumPercentageOfJobs ||
    parseFloat(minimumPercentageOfJobs) > 100 ||
    parseFloat(minimumPercentageOfJobs) <= 0
  ) {
    return {
      id: "minimumPercentageOfJobs",
      field: "minimumPercentageOfJobs",
      message: "Minimum percentage of orders must be between 0 and 100",
    };
  }
  if (!maximumTimeToFill) {
    return {
      id: "maximumTimeToFill",
      field: "maximumTimeToFill",
      message: "Maximum time to fill cannot be empty",
    };
  }
  if (!maximumTimeToFill || parseFloat(maximumTimeToFill) <= 0) {
    return {
      id: "maximumTimeToFill",
      field: "maximumTimeToFill",
      message: "Maximum time to fill must be greater than 0",
    };
  }
  if (allowedRiskLevels.length === 0) {
    return {
      id: "allowedRiskLevels",
      field: "allowedRiskLevels",
      message: "At least one risk level must be selected",
    };
  }
  return null;
};
