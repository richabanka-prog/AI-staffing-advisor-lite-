export const validateRecruiterOverloadInsights = (recruiterOverloadInsights) => {
  const { numberOfJobsToFlagPotentialOverload, numberOfJobsRequiredForOverloadAnalysis, minimumPercentageOfHighRisk } = recruiterOverloadInsights
  if (!numberOfJobsToFlagPotentialOverload || parseFloat(numberOfJobsToFlagPotentialOverload) < 0) {
    return {
      id: "numberOfJobsToFlagPotentialOverload", field: "numberOfJobsToFlagPotentialOverload", message: "Number of orders per recruiter to flag potential overload must be greater than 0"
    }
  }
  if (!numberOfJobsRequiredForOverloadAnalysis || parseFloat(numberOfJobsRequiredForOverloadAnalysis) < 0) {
    return {
      id: "numberOfJobsRequiredForOverloadAnalysis", field: "numberOfJobsRequiredForOverloadAnalysis", message: "Minimum number of orders a recruiter must have for overload analysis must be greater than 0"
    }
  }
  if (!minimumPercentageOfHighRisk || parseFloat(minimumPercentageOfHighRisk) > 100 || parseFloat(minimumPercentageOfHighRisk) < 0) {
    return {
      id: "minimumPercentageOfHighRisk", field: "minimumPercentageOfHighRisk", message: "Minimum percentage of high risk orders must be less than or equal to 100"
    }
  }
  return null
}