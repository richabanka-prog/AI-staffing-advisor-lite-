export const getScoreBreakup = (data, config) => {
  if (!data?.length || !config) return null;
  const dataToParse = config?.recordPosition === "first" ? data?.[0] : data.at(-1);

  if (!dataToParse) {
    return null;
  }

  const scoreBreakup = Array(4).fill("");

  const score = Math.ceil(
    dataToParse?.[config.scoreTargetKey]?.[
    config.scoreValueKey
    ]
  );

  const maxScore = config.scoreMap.at(-1);

  let normalizedScore = score

  if (maxScore !== 100) {
    normalizedScore = Math.ceil((score / maxScore) * 100);
  }

  const scoreIndex = config.scoreMap.findIndex(
    (s) => s >= score
  );

  scoreBreakup[scoreIndex] = {
    label:
      dataToParse?.[config.labelTargetKey]?.[
      config.labelValueKey
      ],
    labelValue: Number(score),
    value: normalizedScore,
    removePercentage: true,
  };

  return scoreBreakup;
};

export const getDescripton = (data, config) => {
  if (!data?.length || !config) return ""

  const dataToParse = data?.[0];
  if (!dataToParse) {
    return null;
  }

  if (!config?.description && !config?.descriptionKeys?.length) return config?.description || ""

  let description = config.description
  config.descriptionKeys.forEach((item, index) => {
    description = description.replace(`$$${index + 1}`, dataToParse?.[item.targetKey]?.[item.valueKey])
  })
  return description
}
