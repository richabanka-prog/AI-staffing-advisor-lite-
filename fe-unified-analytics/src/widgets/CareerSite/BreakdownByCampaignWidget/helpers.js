const ALL_CAMPAIGNS = { display: "All campaigns", key: "" }


export const parseCampaigns = (campaignStr) => {
  try {
    const campaignArr = JSON.parse(campaignStr)
    if (!campaignArr || !campaignArr?.length === 0) return [ALL_CAMPAIGNS]
    return [
      ALL_CAMPAIGNS,
      ...campaignArr.map(item => ({
        display: Object.values(item)[0],
        key: Object.values(item)[0]
      }))
    ]
  } catch (e) {
    return [ALL_CAMPAIGNS]
  }
}

const getCurrentData = (data, config) => {
  if (!data?.length || !config) return []
  return data?.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "Current")
}

const getPreviousData = (data, config) => {
  if (!data?.length || !config) return []
  return data?.filter(item => item?.[config.prevCurrentTargetKey]?.[config.prevCurrentValueKey] === "Previous")
}

export const parseTrafficData = (data, config) => {
  if (!data?.length || !config) return null

  const currentData = getCurrentData(data, config)
  const previousData = getPreviousData(data, config)

  const groupedByDateCurrent = currentData
    .reduce((acc, item) => {
      const date = item?.[config.dateTargetKey]?.[config.dateValueKey];
      const existing = acc.findIndex(d => d?.[config.dateTargetKey]?.[config.dateValueKey] === date)
      if (existing >= 0) {
        const sum = parseInt(acc[existing][config.userCountTargetKey][config.userCountValueKey]) + parseInt(item[config.userCountTargetKey][config.userCountValueKey])
        return [
          ...acc.slice(0, existing),
          { ...item, [config.userCountTargetKey]: { [config.userCountValueKey]: sum } },
          ...acc.slice(existing + 1)
        ]
      } else {
        return [...acc, item]
      }
    }, [])

  const totalVisitorsCurrent = groupedByDateCurrent.reduce((acc, item) => acc += parseInt(item?.[config.userCountTargetKey]?.[config.userCountValueKey] || 0), 0)
  const totalVisitorsPrevious = previousData.reduce((acc, item) => acc += parseInt(item?.[config.userCountTargetKey]?.[config.userCountValueKey] || 0), 0)

  const diffPercent = ((totalVisitorsCurrent - totalVisitorsPrevious) / totalVisitorsPrevious) * 100

  const trafficData = groupedByDateCurrent.map(item => ({
    ...item,
    [config.widgetConfigs.traffic.statTargetKey]: { [config.widgetConfigs.traffic.statValueKey]: totalVisitorsCurrent },
    [config.widgetConfigs.traffic.diffTargetKey]: { [config.widgetConfigs.traffic.diffValueKey]: diffPercent }

  }))

  return trafficData
}

export const parseSpendAndImpactData = (data, config) => {
  if (!data?.length || !config) return null

  // const groupedByDate = data.reduce((acc, item) => {
  //   const date = item?.[config.dateTargetKey]?.[config.dateValueKey];
  //   if (!acc?.some(d => d?.[config.dateTargetKey]?.[config.dateValueKey] === date)) {
  //     acc.push(item)
  //   }
  //   return acc
  // }, [])

  // const widgetConfig = config.widgetConfigs.spendAndImpact

  // let spend = 0, applicationsImpacted = 0, hiresImpacted = 0

  // groupedByDate.forEach(item => {
  //   spend += item[widgetConfig.spendTargetKey]?.[widgetConfig.spendValueKey] || 0
  //   applicationsImpacted += item[widgetConfig.applicationsTargetKey]?.[widgetConfig.applicationsValueKey] || 0
  //   hiresImpacted += item[widgetConfig.hiresTargetKey]?.[widgetConfig.hiresValueKey] || 0
  // })

  const dataObj = data.at(-1)

  return [dataObj]

  // return [
  //   {
  //     [widgetConfig.spendTargetKey]: { [widgetConfig.spendValueKey]: spend },
  //     [widgetConfig.applicationsTargetKey]: { [widgetConfig.applicationsValueKey]: applicationsImpacted },
  //     [widgetConfig.hiresTargetKey]: { [widgetConfig.hiresValueKey]: hiresImpacted },
  //     currency: { value: data[0][Object.keys(data[0]).find(item => item.includes("currency"))].value }
  //   }
  // ]
}

export const parseTopSourcesData = (data, config) => {
  if (!data?.length || !config) return null

  const currentData = getCurrentData(data, config)

  const groupedBySource = currentData.reduce((acc, item) => {
    const source = item?.[config.sourceTargetKey]?.[config.sourceValueKey];
    const existing = acc.findIndex(s => s[config.sourceTargetKey][config.sourceValueKey] === source)
    if (existing >= 0) {
      const sum = parseInt(acc[existing][config.sourceCountTargetKey][config.sourceCountValueKey]) + parseInt(item[config.sourceCountTargetKey][config.sourceCountValueKey])
      return [
        ...acc.slice(0, existing),
        { ...item, [config.sourceCountValueKey]: { [config.sourceCountValueKey]: sum } },
        ...acc.slice(existing + 1)
      ]
    } else {
      return [
        ...acc, item
      ]
    }
  }, [])

  return groupedBySource
}