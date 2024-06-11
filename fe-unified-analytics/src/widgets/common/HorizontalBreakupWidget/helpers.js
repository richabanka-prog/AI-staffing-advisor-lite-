export const getScoreBreakup = (data, config) => {
  const dataToParse = data?.[0];

  if (!dataToParse) {
    return null;
  }

  const scoreBreakup = Array(4).fill("");

  const score = Number(
    dataToParse?.[config.scoreTargetKey]?.[
    config.scoreValueKey
    ]
  ).toPrecision(2);

  const scoreIndex = config.scoreMap.findIndex(
    (s) => s >= score
  );

  scoreBreakup[scoreIndex] = {
    label:
      dataToParse?.[config.labelTargetKey]?.[
      config.labelValueKey
      ],
    value: score,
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
    description = description.replace(`$$${index + 1}`, dataToParse?.[item.target]?.[item.value])
  })
  return description
}
