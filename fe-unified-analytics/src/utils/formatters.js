export const formatDiff = ({
  diff,
  type = "normal",
  suffix = "from previous period",
  defaultDescription = "No change from previous period",
  showPercentage = true,
}) => {
  if (diff === null)
    return {
      text: "No data",
    };
  if (diff === 0) {
    return {
      text: defaultDescription,
    };
  } else if (!!diff) {
    let icon = "";
    if (type === "normal") {
      icon = diff >= 0 ? "greenUp" : "redDown";
    } else {
      icon = diff >= 0 ? "redUp" : "greenDown";
    }

    const abs = Math.abs(diff);

    return {
      icon,
      text: `${abs}${showPercentage ? "%" : ""} ${suffix}`,
    };
  }
};
