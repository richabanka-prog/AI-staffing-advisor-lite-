import { formatNumber } from "../../utils/helpers";

export const parseOverviewData = (data) => {
  const parsedData = [];
  for (const [key, value] of Object.entries(data)) {
    const displayKey = key.split(".")[1];
    parsedData.push({
      title: displayKey,
      value: !!value.value ? formatNumber(value.value) : "",
      unit: !!value.value ? "$" : "",
    });
  }
  return parsedData;
};
