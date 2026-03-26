import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";

export const METRICS = [
  {
    icon: "calendar-filled",
    title: "Avg time to fill",
    key: "timeToFillKey",
  },
  {
    icon: "target",
    title: "Fill probability",
    key: "fillProbabilityKey",
  },
  {
    icon: "warning",
    title: "Risky positions",
    key: "riskyJobsKey",
  },
];

export const parseTopHealthEntities = ({ data, config }) => {
  if (!data?.length || !config) return [];
  const clients = data.map((client) => {
    const name = client[config?.titleKey];
    const healthStatus = client[config?.healthStatusKey];
    const metrics = METRICS.map((item) => ({
      title: item.title,
      value: formatPredictiveMetrics({
        value: client[config?.[item.key]],
        column: item.title,
        type: "compact",
      }),
      icon: item.icon,
    }));

    return {
      title: name,
      healthStatus,
      metrics,
    };
  });
  return clients;
};
