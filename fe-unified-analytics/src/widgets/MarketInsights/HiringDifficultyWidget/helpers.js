export const getHiringDifficultyScoreBreakup = (data, config) => {
  const dataToParse = data?.[0];

  if (!dataToParse) {
    return null;
  }

  const scoreBreakup = Array(4).fill("");

  const hiringDifficultyScore = Number(
    dataToParse?.[config?.hiringDifficultyScoreTargetKey]?.[
      config?.hiringDifficultyScoreValueKey
    ]
  );
  
  const hiringDifficultyIndex = config?.hiringDifficultyScoreMap.findIndex(
    (score) => score >= hiringDifficultyScore
  );

  scoreBreakup[hiringDifficultyIndex] = {
    label:
      dataToParse?.[config?.hiringDifficultyLabelTargetKey]?.[
        config?.hiringDifficultyLabelValueKey
      ],
    value: hiringDifficultyScore,
    removePercentage: true,
  };

  return scoreBreakup;
};
