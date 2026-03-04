import PieChartWidget from "../../../../widgets/common/PieChartWidget";
import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "topApplicationSourcesCampaign", localKey: "utmCampaignTopSources" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "cs_top_application_sources"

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
  "title": "Top application sources",
  labelKey: "Utm Source",
  valueKey: "Apply Completed",
  infoText: "Lifetime metrics - Requires custom setup for campaign ROI tracking",
  filters: [
    {
      "name": "campaign",
      "type": "trigger",
      "getOptionsFromFilters": true,
      "optionsKey": "campaigns",
      "optionIdKey": "key",
      "optionValueKey": "display",
      "updateKey": "topApplicationSourcesCampaign",
      "defaultOption": {
        "display": "All campaigns",
        "key": "-NULL"
      }
    }
  ],
  "filterTargets": [
    {
      "globalKey": "topApplicationSourcesCampaign",
      "localKey": "campaign"
    },
    {
      "globalKey": "campaigns",
      "localKey": "campaigns"
    }
  ],
  "colors": [
    "#7681E8",
    "#649EF5",
    "#59CEE0",
    "#85CB8B",
    "#C5E08C",
    "#EAD485",
    "#FFC296"
  ],
  orientation: "horizontal",
  chartHeight: 160,
  chartWidth: 160,
}

export const TOP_APPLICATION_SOURCES_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: PieChartWidget,
  downloadedFileName: "Top Application Sources",
  config: CONFIG
}
