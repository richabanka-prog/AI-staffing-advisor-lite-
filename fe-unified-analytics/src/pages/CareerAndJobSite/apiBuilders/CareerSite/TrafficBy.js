import StatWithColumnChartWidget from "../../../../widgets/common/StatWithColumnChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "trafficByCampaign", localKey: "utmCampaign" },
  { globalKey: "trafficByMetric", localKey: "visitorsByCampaignParam" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_traffic_by"

export const buildQueryKey = ({
  advancedFilterOptions = [],
  filters,
}) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions = []
}) => {
  const keys = [
    ...Object.values(GLOBAL_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return {
    filters: filterMap,
  }
}

export const buildFilterProps = ({ filters, config }) => {
  const filterTargets = config?.filterTargets || []

  const filterProps = filterTargets.reduce((acc, item) => {
    if (filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  return filterProps
}

export const CONFIG = {
  "showTitle": true,
  "title": "Traffic by",
  "optionSelection": true,
  "parsePeriods": true,
  "plotKey": "Visitors",
  "prevCurrentKey": "Prev Current",
  "xAxisKey": "Event Date",
  "chartColor": "#5C6BC0",
  "statPrefix": "Total",
  "statTargetFilter": "metric",
  "filters": [
    {
      "name": "campaign",
      "type": "trigger",
      "getOptionsFromFilters": true,
      "optionsKey": "campaigns",
      "updateKey": "trafficByCampaign",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "defaultOption": {
        "display": "All campaigns",
        "key": "-NULL"
      }
    },
    {
      "name": "metric",
      "type": "trigger",
      "updateKey": "trafficByMetric",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "options": [
        {
          "key": "unique^_visitors",
          "display": "Unique visitors"
        },
        {
          "key": "total^_visitors",
          "display": "Total visitors"
        },
        {
          "key": "new^_visitors",
          "display": "New visitors"
        },
        {
          "key": "returning^_visitors",
          "display": "Returning visitors"
        }
      ]
    }
  ],
  "filterTargets": [
    {
      "globalKey": "campaigns",
      "localKey": "campaigns"
    },
    {
      "globalKey": "trafficByCampaign",
      "localKey": "campaign"
    },
    {
      "globalKey": "trafficByMetric",
      "localKey": "metric"
    },
  ]
}

export const TRAFFIC_BY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: StatWithColumnChartWidget,
  downloadedFileName: "Traffic By",
  config: CONFIG
}