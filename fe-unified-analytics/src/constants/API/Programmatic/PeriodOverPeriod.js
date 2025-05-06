import { LOOKER_FILTER_KEYS } from "../../AppConstants";

const ADDITIONAL_FILTERS = [
  "periodSelection",
  "periodOverPeriodDatePeriod",
  "periodOverPeriodUseOldNewTable"
]

const SORTS = [
  "filter_data.sortBy",
  "filter_data.attributes"
]

export const WIDGET_CONFIG = {
  "showTitle": false,
  "title": "Compare",
  "optionSelection": false,
  "plotRatio": true,
  "legends": true,
  "viewMore": false,
  "xAxisKey": "job_count_and_stats.date_value",
  "xAxisValueKey": "value",
  "currencyTargetKey": "job_count_and_stats.currency",
  "currencyValueKey": "value",
  "xAxisKeyType": "date",
  "multiColor": false,
  "dataColumns": [
    {
      "dataTargetKey": "job_count_and_stats.dimension_1",
      "dataValueKey": "value"
    },
    {
      "dataTargetKey": "job_count_and_stats.dimension_2",
      "dataValueKey": "value"
    }
  ],
  "filters": [
    {
      "dataTargetKey": "job_count_and_stats.parameter_1",
      "dataValueKey": "value"
    },
    {
      "dataTargetKey": "job_count_and_stats.parameter_2",
      "dataValueKey": "value"
    }
  ],
  "timeFilter": false,
  "timeFilterUpdateKey": "job_count_and_stats.date_period",
  "timeFilterTargetKey": "job_count_and_stats.date_period",
  "timeFilterValueKey": "value"
}

export const buildQueryKey = ({ advancedFilterOptions, filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return ["periodOverPeriod", filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    ...ADDITIONAL_FILTERS
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  return {
    filters: filterMap,
    sorts: SORTS
  }
}

export const processWidgetData = (data, config) => {
  if (!data?.length || !config) return []
  return data
  // const processedData = data
  //   .filter(item => Boolean(item[config.xAxisKey]))
  //   .map(item => {
  //     const xAxisValue = item[config.xAxisKey]
  //     const currency = data.find(item => !!item[config.currencyTargetKey])
  //     const currencyEntry = {
  //       [config.currencyTargetKey]: {
  //         [config.currencyValueKey]: currency[config.currencyTargetKey]
  //       }
  //     }
  //     const dataColumns = config.dataColumns.reduce((acc, col) => {
  //       const value = item[col.dataTargetKey]
  //       return {
  //         ...acc,
  //         [col.dataTargetKey]: {
  //           [col.dataValueKey]: value
  //         }
  //       }
  //     }, {})

  //     return {
  //       ...item,
  //       ...dataColumns,
  //       ...currencyEntry,
  //       [config.xAxisKey]: {
  //         [config.xAxisValueKey]: xAxisValue,
  //       },

  //     }
  //   })

  // return processedData
}

export const PERIOD_OVER_PERIOD_CONFIG_MAP = {
  processWidgetData,
  buildPayload,
  buildQueryKey
}
