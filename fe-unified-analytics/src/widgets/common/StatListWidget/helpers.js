import { formatDiff } from "../../../utils/formatters";
import { formatNumberThousandSeparatedWithoutCurrency, getDiffValue } from "../../../utils/helpers";
import { formatPredictiveMetrics } from "../../../utils/predictiveAnalyticsFormatters";

const parseValue = (data, config) => {
  if (config?.type === "number") {
    return formatNumberThousandSeparatedWithoutCurrency(data?.[config?.key]);
  }
  if (config?.type === "time") {
    const secondsValue = data?.[config?.key];
    const date = new Date(secondsValue * 1000);
    const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
    return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`;
  }
  return data?.[config?.key];
};

export const parseStatList = ({ data, config }) => {
  if (!data?.length || !config) return [];
  if (config?.parseDiffFromPrevious) {
    const current = data.find((item) => item[config?.prevCurrentKey] === "Current");
    if (!current) return [];
    const metrics = config?.metrics?.map((metric) => {
      let value = current[metric.key];
      if (!value) {
        value = "N/A";
      }
      if (config?.usePredictiveFormatting) {
        value = formatPredictiveMetrics({ value, column: metric.title });
      } else {
        value = formatNumberThousandSeparatedWithoutCurrency(
          value,
          "standard",
          metric?.showDecimal || 0,
          metric?.showDecimal || 2
        );
      }
      const diff = getDiffValue(current[metric.diffKey]);
      return {
        title: metric.title,
        value: value,
        icon: metric.icon,
        infoText: metric?.infoText || "",
        description: metric?.descriptionKey
          ? `(${current[metric.descriptionKey]} ${metric?.descriptionSuffix})`
          : null,
        showDiff: !!metric.diffKey,
        diff: formatDiff({
          diff,
          type: metric?.diffType,
        }),
      };
    });
    return metrics;
  }
  if (config?.metrics?.length) {
    const metrics = config?.metrics?.map((metric) => {
      let value = parseValue(data?.[0], metric);
      if (!value) {
        value = "N/A";
      }
      if (config?.usePredictiveFormatting) {
        value = formatPredictiveMetrics({ value, column: metric.title });
      } else {
        value = formatNumberThousandSeparatedWithoutCurrency(
          value,
          "standard",
          metric?.showDecimal || 0,
          metric?.showDecimal || 2
        );
      }
      const diff = getDiffValue(data?.[0]?.[metric.diffKey]);
      return {
        title: metric.title,
        value: value,
        icon: metric.icon,
        infoText: metric?.infoText || "",
        description: metric?.descriptionKey
          ? `(${data?.[0]?.[metric.descriptionKey]} ${metric?.descriptionSuffix})`
          : null,
        showDiff: !!metric.diffKey,
        diff: formatDiff({
          diff,
          type: metric?.diffType,
        }),
      };
    });
    return metrics;
  }
  const metrics = data?.map((item) => ({
    title: item?.[config?.titleKey],
    value: item?.[config?.valueKey],
    icon: item?.[config?.iconKey],
    diff: { text: item?.[config?.descriptionKey] },
    showDiff: !!item?.[config?.descriptionKey],
  }));
  return metrics;
};
