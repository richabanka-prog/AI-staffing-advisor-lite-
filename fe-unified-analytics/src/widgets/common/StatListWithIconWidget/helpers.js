const getDiffIcon = (currentmonthValue) => {
  if (!currentmonthValue) {
    return null;
  }

  if (currentmonthValue > 0) {
    return "greenUp";
  }

  if (currentmonthValue < 0) {
    return "redDown";
  }
};

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;
  const dataToParse = data.at(-1);
  return config.labelIconMap.map((item) => ({
    title: item.title,
    value: dataToParse[item.countTargetKey][item.countValueKey],
    description: !!dataToParse[item.descriptionTargetKey][config.valueKey]
      ? `${dataToParse[item.descriptionTargetKey][item.descriptionValueKey]}${
          config.descriptionSuffix
        }`
      : "No change from last month",
    icon: item?.icon || "",
    diffIcon: getDiffIcon(
      dataToParse[item.descriptionTargetKey][config.valueKey]
    ),
    iconHeight: config.iconHeight,
    iconWidth: config.iconWidth,
  }));
};
