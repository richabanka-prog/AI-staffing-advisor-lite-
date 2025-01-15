import React from 'react';

import { UpdateDescription } from './styles';

import InfoDropdown from './InfoDropdown';

import { STRING_SEPARATOR } from '../../../constants/AppConstants';
import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';

const UPDATE_TYPES = [
  {
    type: "JOB_LOCATION",
    title: "New locations detected",
    description: "$$1 has started posting jobs in $$2",
    getDescription: (item, config, index) => {
      const clientName = item[config.clientTargetKey][config.clientValueKey]
      const locations = item[config.updateTargetKey][config.updateValueKey]?.split(",")
      const locationString = locations?.length > 1 ? `${locations.length} locations` : locations[0]
      const descStr = `${clientName} has started posting jobs in ${locationString}`
      if (locations?.length === 1) return <UpdateDescription>{descStr}</UpdateDescription>
      const title = "Locations"
      const items = locations?.map((location) => ({ label: location }))
      const locationStr = `${clientName} has started posting jobs in ${STRING_SEPARATOR} locations`
      return <InfoDropdown description={locationStr} value={locations.length} title={title} items={items} index={index} total={item.total} />
    }
  },
  {
    type: "JOB_POSTING",
    title: "Job posting volume changes",
    description: "$$1 has $$2 their hiring volume by $$3 in the last month",
    getDescription: (item, config) => {
      const clientName = item[config.clientTargetKey][config.clientValueKey]
      const diff = formatNumberThousandSeparatedWithoutCurrency(parseFloat(item[config.updateTargetKey][config.updateValueKey].replace("%", "")), "standard", 0, 0)
      const diffString = diff > 0 ? "increased" : "decreased"
      const descStr = `${clientName} has ${diffString} their hiring volume by ${diff}% in the current month`
      return <UpdateDescription>{descStr}</UpdateDescription>
    }
  },
  {
    type: "JOB_SALARY",
    title: "Significant salary changes",
    description: "$$1 has $$2 salaries for $$3 in $$4 by $$5",
    getDescription: (item, config) => {
      const clientName = item[config.clientTargetKey][config.clientValueKey]
      const diff = formatNumberThousandSeparatedWithoutCurrency(parseFloat(item[config.updateTargetKey][config.updateValueKey].replace("%", "")), "standard", 0, 0)
      const diffString = diff > 0 ? "increased" : "decreased"
      const location = item[config.locationTargetKey][config.locationValueKey]
      const descStr = `${clientName} has ${diffString} salaries by ${diff}% in ${location}`
      return <UpdateDescription>{descStr}</UpdateDescription>
    }
  }
]

export const parseUpdates = (data, config) => {
  if (!data?.length || !config) return []

  return data
    .map((item, index, total) => {
      const updateType = UPDATE_TYPES.find((type) => type.type === item[config.metricTargetKey][config.metricValueKey])
      if (!updateType) return null;
      return {
        title: updateType.title,
        data: item,
        type: updateType,
        index,
      }
    })
    .filter(Boolean);
}
