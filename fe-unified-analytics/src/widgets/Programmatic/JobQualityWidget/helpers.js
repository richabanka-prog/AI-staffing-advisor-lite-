import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";

export const getJobCount = (data, config) => {
  return formatNumberThousandSeparatedWithoutCurrency(
    data?.[config.jobCountKey] || 0,
    "compact",
    0,
    0
  );
};

export const getOriginalScore = (data, config) => {
  return data?.[config.originalScoreKey] || "0";
};

export const getOptimisedScore = (data, config) => {
  return data?.[config.optimisedScoreKey] || "0";
};

export const isDataNull = (data, config) => {
  if (!data?.length || !data?.[0] || !config) return true;

  const first = data?.[0];

  const jobCount = getJobCount(first, config);
  const originalScore = getOriginalScore(first, config);
  const optimisedScore = getOptimisedScore(first, config);

  return !+jobCount && !+originalScore && !+optimisedScore;
};
