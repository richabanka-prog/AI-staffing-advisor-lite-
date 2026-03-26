import { formatPredictiveMetrics } from "../../../utils/predictiveAnalyticsFormatters";

/**
 * Calculates the change between current and compare values
 */
const calculateMetricChange = (currentValue, compareValue, diffType) => {
  if (
    currentValue === null ||
    currentValue === undefined ||
    compareValue === null ||
    compareValue === undefined
  ) {
    return null;
  }

  const current = parseFloat(currentValue);
  const compare = parseFloat(compareValue);

  if (isNaN(current) || isNaN(compare) || compare === 0) {
    return null;
  }

  if (current === compare) {
    return {
      value: `0 % (${Math.abs(Math.round(compareValue))})`,
      icon: null,
    };
  }

  const diff = ((current - compare) / compare) * 100;

  const icon = (() => {
    if (diffType === "normal" || !diffType) {
      return diff > 0 ? "greenUp" : "redDown";
    }
    // For metrics where decrease is good (like risky positions)
    return diff > 0 ? "redUp" : "greenDown";
  })();

  const formattedDiff =
    Math.abs(diff) < 1 ? Math.abs(diff).toFixed(1) : Math.abs(Math.round(diff)).toString();
  const compareString = () => {
    if (formattedDiff !== "0") return `${formattedDiff} % (${Math.abs(Math.round(compareValue))})`;
    else return "N/A";
  };
  return {
    value: `${compareString()}`,
    icon,
  };
};

export const parseStatList = ({ data, config }) => {
  if (!data?.length || !config) return [];
  if (config?.parseFromPrevCurrent) {
    const current = data.find((item) => item[config?.prevCurrentKey] === "Current");
    if (!current) return [];
    const metrics = config?.metrics?.map((metric) => {
      let value = current[metric.key];
      if (value === null || value === undefined || value === "") {
        value = "N/A";
      } else {
        value = formatPredictiveMetrics({ value, column: metric.title });
      }

      // Handle risky percent in title for Risky Positions
      let title = metric.title;
      if (metric.riskyPercentKey) {
        const riskyPercent = current[metric.riskyPercentKey];
        if (riskyPercent !== null && riskyPercent !== undefined) {
          // Round the risky percent value (convert decimal to percentage and round)
          const roundedPercent = Math.round(riskyPercent * 100);
          title = `${metric.title} (${roundedPercent}%)`;
        }
      }

      // Calculate change if compareKey is provided
      const change = metric.compareKey
        ? calculateMetricChange(current[metric.key], current[metric.compareKey], metric.diffType)
        : metric.changeKey
          ? current[metric.changeKey]
          : null;

      return {
        title: title,
        value: value,
        icon: metric.icon,
        iconComponent: metric.iconComponent,
        iconColor: metric.iconColor,
        subtext: metric.subtextKey ? current[metric.subtextKey] : null,
        change: change,
        changeIcon: change?.icon || metric.changeIcon,
        graphImage: metric.graphImageKey
          ? current[metric.graphImageKey]
          : metric.graphImage || null,
        graphComponent: metric.graphComponent,
      };
    });
    return metrics;
  }
  const metrics = config?.metrics?.map((metric) => {
    let value = data?.[0]?.[metric.key];
    if (value === null || value === undefined || value === "") {
      value = "N/A";
    } else {
      value = formatPredictiveMetrics({ value, column: metric.title });
    }

    // Handle risky percent in title for Risky Positions
    let title = metric.title;
    if (metric.riskyPercentKey) {
      const riskyPercent = data?.[0]?.[metric.riskyPercentKey];
      if (riskyPercent !== null && riskyPercent !== undefined) {
        // Round the risky percent value (convert decimal to percentage and round)
        const roundedPercent = Math.round(riskyPercent * 100);
        title = `${metric.title} (${roundedPercent}%)`;
      }
    }

    // Calculate change if compareKey is provided
    const change = metric.compareKey
      ? calculateMetricChange(
          data?.[0]?.[metric.key],
          data?.[0]?.[metric.compareKey],
          metric.diffType
        )
      : metric.changeKey
        ? data?.[0]?.[metric.changeKey]
        : null;

    return {
      title: title,
      value: value,
      icon: metric.icon,
      iconComponent: metric.iconComponent,
      iconColor: metric.iconColor,
      subtext: metric.subtextKey ? data?.[0]?.[metric.subtextKey] : null,
      change: change,
      changeIcon: change?.icon || metric.changeIcon,
      graphImage: metric.graphImageKey
        ? data?.[0]?.[metric.graphImageKey]
        : metric.graphImage || null,
      graphComponent: metric.graphComponent,
    };
  });
  return metrics;
};
