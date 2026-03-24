import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";

export const TABS = [
  {
    title: "Top 10 client\'s health",
    filterKey: "client",
    columnHeader: "Client",
    updateKey: "clientFilterKey",
  },
  {
    title: "Top 10 cost center's health",
    filterKey: "cost^_center",
    columnHeader: "Cost center",
    updateKey: "costCenterFilterKey",
  },
];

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
    title: "Risky orders",
    key: "riskyJobsKey",
  },
];

export const parseTopHealthEntities = ({ data, config }) => {
  if (!data?.length || !config) return [];
  const clients = data
    .filter((client) => !!client[config?.healthStatusKey])
    .map((client) => {
      const name = client[config?.titleKey].toLocaleLowerCase();
      const healthStatus = client[config?.healthStatusKey];
      const healthExplanation = client[config?.healthExplanationKey];
      const totalJobs = client[config?.totalJobsKey];
      const riskyJobs = `${formatPredictiveMetrics({ value: client[config?.riskyJobsKey], column: "Risky positions", type: "compact" })}/${totalJobs.toLocaleString()}`;
      const metrics = [
        ...METRICS.slice(0, 2).map((item) => ({
          title: item.title,
          value: formatPredictiveMetrics({
            value: client[config?.[item.key]],
            column: item.title,
            type: "compact",
          }),
          icon: item.icon,
        })),
        {
          title: "Risky orders",
          value: riskyJobs,
          icon: "warning",
        },
      ];

      return {
        title: name,
        healthStatus,
        totalJobs,
        healthExplanation,
        metrics,
      };
    });
  return clients;
};
