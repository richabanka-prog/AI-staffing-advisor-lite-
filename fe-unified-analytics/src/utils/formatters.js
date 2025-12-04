import { convertNegativePercentageToPositive } from "./helpers"

export const formatDiff = ({
  diff,
  type = "normal",
  defaultDescription = "No change from previous period"
}) => {
  console.log({ diff, type })
  if (diff === 0) {
    return {
      text: defaultDescription
    }
  } else if (!!diff) {
    let icon = ""
    if (type === "normal") {
      icon = diff >= 0 ? "greenUp" : "redDown"
    } else {
      icon = diff >= 0 ? "redUp" : "greenDown"
    }
    return {
      icon,
      text: `${convertNegativePercentageToPositive(diff)} from previous period`
    }
  }
}
