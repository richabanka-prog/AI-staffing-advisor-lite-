export const validateRecruiterOverloadInsights = (recruiterOverloadInsights) => {
  const {
    numberOfJobsToFlagPotentialOverload,
    numberOfJobsRequiredForOverloadAnalysis,
    minimumPercentageOfHighRisk,
  } = recruiterOverloadInsights;
  if (!numberOfJobsToFlagPotentialOverload) {
    return {
      id: "numberOfJobsToFlagPotentialOverload",
      field: "numberOfJobsToFlagPotentialOverload",
      message: "Number of orders per recruiter to flag potential overload cannot be empty",
    };
  }
  if (numberOfJobsToFlagPotentialOverload % 1 !== 0) {
    return {
      id: "numberOfJobsToFlagPotentialOverload",
      field: "numberOfJobsToFlagPotentialOverload",
      message: "Number of orders per recruiter to flag potential overload cannot be a decimal",
    };
  }
  if (parseFloat(numberOfJobsToFlagPotentialOverload) <= 0) {
    return {
      id: "numberOfJobsToFlagPotentialOverload",
      field: "numberOfJobsToFlagPotentialOverload",
      message: "Number of orders per recruiter to flag potential overload must be greater than 0",
    };
  }
  if (!numberOfJobsRequiredForOverloadAnalysis) {
    return {
      id: "numberOfJobsRequiredForOverloadAnalysis",
      field: "numberOfJobsRequiredForOverloadAnalysis",
      message:
        "Minimum number of orders a recruiter must have for overload analysis cannot be empty",
    };
  }
  if (numberOfJobsRequiredForOverloadAnalysis % 1 !== 0) {
    return {
      id: "numberOfJobsRequiredForOverloadAnalysis",
      field: "numberOfJobsRequiredForOverloadAnalysis",
      message:
        "Minimum number of orders a recruiter must have for overload analysis cannot be a decimal",
    };
  }
  if (parseFloat(numberOfJobsRequiredForOverloadAnalysis) <= 0) {
    return {
      id: "numberOfJobsRequiredForOverloadAnalysis",
      field: "numberOfJobsRequiredForOverloadAnalysis",
      message:
        "Minimum number of orders a recruiter must have for overload analysis must be greater than 0",
    };
  }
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
