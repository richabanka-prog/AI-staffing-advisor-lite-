export const validateRange = (ranges) => {
  for (const [index, range] of ranges.entries()) {
    if (index === 0) {
      if (range.min !== 0) {
        return {
          id: range.id,
          field: "min",
          message: "Threshold value should start from  0",
        };
        break;
      }
      if (range.min === range.max) {
        return {
          id: range.id,
          field: "max",
          message: "Min and max values cannot be the same",
        };
        break;
      }
      // if (range.min > range.max) {
      //   return {
      //     id: range.id, field: "max", message: "Min and max values cannot be the same"
      //   }
      // }
    } else if (index === ranges.length - 1) {
      if (range.max !== 1) {
        return {
          id: range.id,
          field: "max",
          message: "Threshold value should not exceed 1",
        };
        break;
      }
      if (range.min === range.max) {
        return {
          id: range.id,
          field: "min",
          message: "Min and max values cannot be the same",
        };
        break;
      }
      const prev = ranges[index - 1];
      if (range.min !== prev.max) {
        return {
          id: range.id,
          field: "min",
          message: "Min should be same as max of previous stage",
        };
        break;
      }
    } else {
      const prev = ranges[index - 1];
      if (range.min !== prev.max) {
        return {
          id: range.id,
          field: "min",
          message: "Min should be same as max of previous stage",
        };
        break;
      }
      if (range.min === range.max) {
        return {
          id: range.id,
          field: "max",
          message: "Min and max values cannot be the same",
        };
        break;
      }
      if (range.min > range.max) {
        return {
          id: range.id,
          field: "min",
          message: "Min should be less than max",
        };
      }
    }
  }
  return null;
};
