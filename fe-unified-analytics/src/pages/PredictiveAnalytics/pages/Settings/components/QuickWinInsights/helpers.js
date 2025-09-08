export const validateQuickWinInsights = (quickWins) => {
  const { fillProbabilityRequired, minimumPercentageOfJobs, maximumTimeToFill, allowedRiskLevels } = quickWins
  if (!fillProbabilityRequired || parseFloat(fillProbabilityRequired) > 100 || parseFloat(fillProbabilityRequired) < 0) {
    return {
      id: "fillProbabilityRequired", field: "fillProbabilityRequired", message: "Fill probability required must be less than or equal to 100"
    }
  }
  if (!minimumPercentageOfJobs || parseFloat(minimumPercentageOfJobs) > 100 || parseFloat(minimumPercentageOfJobs) < 0) {
    return {
      id: "minimumPercentageOfJobs", field: "minimumPercentageOfJobs", message: "Minimum percentage of jobs must be less than or equal to 100"
    }
  }
  if (!maximumTimeToFill || parseFloat(maximumTimeToFill) < 0) {
    return {
      id: "maximumTimeToFill", field: "maximumTimeToFill", message: "Maximum time to fill must be greater than 0"
    }
  }
  if (allowedRiskLevels.length === 0) {
    return {
      id: "allowedRiskLevels", field: "allowedRiskLevels", message: "At least one risk level must be selected"
    }
  }
  return null
}