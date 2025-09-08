export const validateRiskInsights = (minimumPercentageOfHighRisk) => {
  if (!minimumPercentageOfHighRisk || parseFloat(minimumPercentageOfHighRisk) > 100 || parseFloat(minimumPercentageOfHighRisk) < 0) {
    return {
      id: "minimumPercentageOfHighRisk", field: "minimumPercentageOfHighRisk", message: "Minimum percentage of high risk orders must be less than or equal to 100"
    }
  }
  return null
}