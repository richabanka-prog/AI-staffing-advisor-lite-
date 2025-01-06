const UPDATE_TYPES = [
  {
    type: "JOB_LOCATION",
    title: "New locations detected",
    description: "$$1 has started posting jobs in $$2",
    getDescription: (item, config) => {
      const clientName = item[config.clientTargetKey][config.clientValueKey]
      const locations = item[config.updateTargetKey][config.updateValueKey]?.split(",")
      const locationString = locations?.length > 1 ? `${locations.length} locations` : locations[0]
      return `${clientName} has started posting jobs in ${locationString}`
    }
  },
  {
    type: "JOB_POSTING",
    title: "Job posting volume changes",
    description: "$$1 has $$2 their hiring volume by $$3 in the last month",
    getDescription: (item, config) => {
      const clientName = item[config.clientTargetKey][config.clientValueKey]
      const diff = parseInt(item[config.updateTargetKey][config.updateValueKey].replace("%", ""))
      const diffString = diff > 0 ? "increased" : "decreased"
      return `${clientName} has ${diffString} their hiring volume by ${diff}% in the last month`
    }
  },
  {
    type: "SALARY",
    title: "Significant salary changes",
    description: "$$1 has $$2 salaries for $$3 in $$4 by $$5",
    getDescription: (item, config, filters) => {
      const clientName = item[config.clientTargetKey][config.clientValueKey]
      const diff = parseInt(item[config.updateTargetKey][config.updateValueKey].replace("%", ""))
      const diffString = diff > 0 ? "increased" : "decreased"
      // const category = filters?.category || ""
      // const location = filters?.location || ""
      return `${clientName} has ${diffString} salaries by ${diff}%`
    }
  }
]

export const parseUpdates = (data, config) => {
  if (!data?.length || !config) return []

  return data
    .filter((item) => UPDATE_TYPES.find((type) => type.type === item[config.metricTargetKey][config.metricValueKey]))
    .map((item) => {
      const updateType = UPDATE_TYPES.find((type) => type.type === item[config.metricTargetKey][config.metricValueKey])
      return {
        title: updateType.title,
        description: updateType.getDescription(item, config)
      }
    })
}
