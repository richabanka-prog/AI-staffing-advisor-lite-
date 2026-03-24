export const validateWithdrawalInsights = (minimumWithdrawalRate) => {
  if (!minimumWithdrawalRate) {
    return {
      id: "minimumWithdrawalRate",
      field: "minimumWithdrawalRate",
      message: "Minimum withdrawal rate cannot be empty",
    };
  }
  if (parseFloat(minimumWithdrawalRate) > 100 || parseFloat(minimumWithdrawalRate) <= 0) {
    return {
      id: "minimumWithdrawalRate",
      field: "minimumWithdrawalRate",
      message: "Minimum withdrawal rate must be between 0 and 100",
    };
  }
  return null;
};
