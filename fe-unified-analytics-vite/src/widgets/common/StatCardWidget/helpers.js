export const parseData = (data, config) => {
  if (!data?.length || !config) return null
  return data.map(item => ({
    title: item[config.titleTargetKey][config.titleValueKey],
    value: item[config.ratingTargetKey][config.ratingValueKey],
    description: item[config.descriptionTargetKey][config.descriptionValueKey],
    icon: config?.icon || "",
    label: item?.[config.labelTargetKey]?.[config.labelValueKey] || ""
  }))
}
