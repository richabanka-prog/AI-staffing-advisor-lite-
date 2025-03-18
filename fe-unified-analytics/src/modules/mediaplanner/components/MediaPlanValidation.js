// Add this validation function to your MediaPlan.js file

/**
 * Validates the form inputs based on the relationships between primary, secondary, and tertiary inputs
 * @param {Object} formState - The current form state
 * @returns {Object} - Validation result with isValid flag and any error messages
 */
export const validateFormInputs = (formState) => {
    const result = {
      isValid: true,
      errors: {}
    };
  
    // Determine which input is primary based on which one is filled
    const primaryInput = determinePrimaryInput(formState);
    
    if (!primaryInput) {
      result.isValid = false;
      result.errors.primary = "At least one primary input is required";
      return result;
    }
    
    // Validate secondary and tertiary inputs based on primary input
    switch (primaryInput) {
      case "budget":
        validateBudgetAsPrimary(formState, result);
        break;
      case "cpaGoal":
        validateCpaGoalAsPrimary(formState, result);
        break;
      case "applies":
        validateAppliesAsPrimary(formState, result);
        break;
      case "cphGoal":
        validateCphGoalAsPrimary(formState, result);
        break;
      case "hires":
        validateHiresAsPrimary(formState, result);
        break;
      default:
        break;
    }
    
    return result;
  };
  
  /**
   * Determines which input is the primary one based on which fields are filled
   * @param {Object} formState - The current form state
   * @returns {string|null} - The name of the primary input or null if none found
   */
  export const determinePrimaryInput = (formState) => {
    // Check which input is filled first (priority order)
    if (formState.budget && formState.budget.trim() !== "" && formState.budget !== "0") {
      return "budget";
    }
    if (formState.cpaGoal && formState.cpaGoal.trim() !== "" && formState.cpaGoal !== "0") {
      return "cpaGoal";
    }
    if (formState.applies && formState.applies.trim() !== "" && formState.applies !== "0") {
      return "applies";
    }
    if (formState.cphGoal && formState.cphGoal.trim() !== "" && formState.cphGoal !== "0") {
      return "cphGoal";
    }
    if (formState.hires && formState.hires.trim() !== "" && formState.hires !== "0") {
      return "hires";
    }
    
    return null;
  };
  
  /**
   * Validates form when Budget is the primary input
   * @param {Object} formState - The current form state
   * @param {Object} result - The validation result object to update
   */
  export const validateBudgetAsPrimary = (formState, result) => {
    // For Budget as primary, secondary can be CPA Goal, Applies, CPH Goal, or Hires
    const hasSecondaryInput = 
      (formState.cpaGoal && formState.cpaGoal.trim() !== "") ||
      (formState.applies && formState.applies.trim() !== "") ||
      (formState.cphGoal && formState.cphGoal.trim() !== "") ||
      (formState.hires && formState.hires.trim() !== "");
    
    // Secondary input is optional, so no validation needed if none provided
    if (!hasSecondaryInput) {
      return;
    }
    
    // Check ATH% requirement based on secondary input
    if ((formState.cphGoal && formState.cphGoal.trim() !== "") || 
        (formState.hires && formState.hires.trim() !== "")) {
      // ATH% is mandatory when secondary is CPH Goal or Hires
      if (!formState.athPercentage || formState.athPercentage.trim() === "") {
        result.isValid = false;
        result.errors.athPercentage = "ATH% is required when CPH Goal or Hires is selected as secondary input";
      }
    }
  };
  
  /**
   * Validates form when CPA Goal is the primary input
   * @param {Object} formState - The current form state
   * @param {Object} result - The validation result object to update
   */
  export const validateCpaGoalAsPrimary = (formState, result) => {
    // For CPA Goal as primary, secondary can be Budget or Applies
    const hasSecondaryInput = 
      (formState.budget && formState.budget.trim() !== "") ||
      (formState.applies && formState.applies.trim() !== "");
    
    // Secondary input is optional, so no validation needed if none provided
    if (!hasSecondaryInput) {
      return;
    }
    
    // No mandatory ATH% for any secondary input when CPA Goal is primary
  };
  
  /**
   * Validates form when Applies is the primary input
   * @param {Object} formState - The current form state
   * @param {Object} result - The validation result object to update
   */
  export const validateAppliesAsPrimary = (formState, result) => {
    // For Applies as primary, secondary can be Budget or CPA Goal
    const hasSecondaryInput = 
      (formState.budget && formState.budget.trim() !== "") ||
      (formState.cpaGoal && formState.cpaGoal.trim() !== "");
    
    // Secondary input is optional, so no validation needed if none provided
    if (!hasSecondaryInput) {
      return;
    }
    
    // No mandatory ATH% for any secondary input when Applies is primary
  };
  
  /**
   * Validates form when CPH Goal is the primary input
   * @param {Object} formState - The current form state
   * @param {Object} result - The validation result object to update
   */
  export const validateCphGoalAsPrimary = (formState, result) => {
    // For CPH Goal as primary, secondary can be Budget or Hires
    const hasSecondaryInput = 
      (formState.budget && formState.budget.trim() !== "") ||
      (formState.hires && formState.hires.trim() !== "");
    
    // Secondary input is optional, but ATH% is always mandatory with CPH Goal
    if (!formState.athPercentage || formState.athPercentage.trim() === "") {
      result.isValid = false;
      result.errors.athPercentage = "ATH% is required when CPH Goal is the primary input";
    }
  };
  
  /**
   * Validates form when Hires is the primary input
   * @param {Object} formState - The current form state
   * @param {Object} result - The validation result object to update
   */
  export const validateHiresAsPrimary = (formState, result) => {
    // For Hires as primary, secondary can be Budget or CPH Goal
    const hasSecondaryInput = 
      (formState.budget && formState.budget.trim() !== "") ||
      (formState.cphGoal && formState.cphGoal.trim() !== "");
    
    // Secondary input is optional, but ATH% is always mandatory with Hires
    if (!formState.athPercentage || formState.athPercentage.trim() === "") {
      result.isValid = false;
      result.errors.athPercentage = "ATH% is required when Hires is the primary input";
    }
  };