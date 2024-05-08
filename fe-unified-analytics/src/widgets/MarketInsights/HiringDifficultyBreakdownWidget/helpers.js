const titleCase = (text) => {
  if (!text) {
    return "";
  }
  return text
    .toLowerCase()
    .replace(/(^|\s)\S/g, (firstLetter) => firstLetter.toUpperCase());
};

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;

  const dataToParse = data?.[0];

  if (!dataToParse) {
    return null;
  }

  return [
    {
      title: "Relative supply",
      value:
        dataToParse?.[config?.relativeSupplyDemandLabelTargetKey]?.[
          config?.relativeSupplyDemandLabelValueKey
        ] || "",
      description: `${
        dataToParse?.[config?.relativeSupplyDemandRatioTargetKey]?.[
          config?.relativeSupplyDemandRatioValueKey
        ] || ""
      } candidate(s) per opening`,
      icon: config?.relativeSupplyIcon || "",
    },
    {
      title: "Typical posting duration",
      value:
        dataToParse?.[config?.postingDurationLabelTargetKey]?.[
          config?.postingDurationLabelValueKey
        ] || "",
      description: `${
        dataToParse?.[config?.postingDurationJobsLessThanTargetKey]?.[
          config?.postingDurationJobsLessThanValueKey
        ] || ""
      }% jobs are ${
        config?.POSTING_DURATION_LABEL_TEXT_MAP?.[
          dataToParse?.[config?.postingPositionLabelTargetKey]?.[
            config?.postingPositionLabelValueKey
          ]
        ] || ""
      }`,
      icon: config?.postingDurationIcon || "",
    },
    {
      title: "Your competition",
      value:
        dataToParse?.[config?.supplyDemandCompetitionLabelTargetKey]?.[
          config?.supplyDemandCompetitionLabelValueKey
        ] || "",
      description:
        !!dataToParse?.[config?.demandDifferenceTargetKey]?.[
          config?.demandDifferenceValueKey
        ] &&
        `${Math.abs(
          dataToParse?.[config?.demandDifferenceTargetKey]?.[
            config?.demandDifferenceValueKey
          ]
        )} ${
          dataToParse?.[config?.demandDifferenceTargetKey]?.[
            config?.demandDifferenceValueKey
          ] > 0
            ? "higher"
            : "lower"
        }`,
      icon: config?.competitionIcon || "",
    },
    {
      title: "Competitive concentration",
      value:
        dataToParse?.[config?.competitionCategoryTargetKey]?.[
          config?.competitionCategoryValueKey
        ] || "",
      description:
        config?.COMPETITION_CATEGORY_SUBTEXT_MAP?.[
          titleCase(
            dataToParse?.[config?.competitionCategoryTargetKey]?.[
              config?.competitionCategoryValueKey
            ]
          )
        ] || "",
      icon: config?.competitiveConcentrationIcon || "",
    },
  ];
};
