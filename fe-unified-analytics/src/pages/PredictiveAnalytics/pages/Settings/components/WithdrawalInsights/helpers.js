export const validateWithdrawalInsights = (minimumWithdrawalRate) => {
  if (!minimumWithdrawalRate || parseFloat(minimumWithdrawalRate) > 100 || parseFloat(minimumWithdrawalRate) < 0) {
    return {
      id: "minimumWithdrawalRate", field: "minimumWithdrawalRate", message: "Minimum withdrawal rate must be less than or equal to 100"
    }
  }
  return null
}