import CompareWidget from "../../../../widgets/Programmatic/CompareWidget"
import TableWidget from "../../../../widgets/Programmatic/TableWidget"

import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants"

const TITLE = "Source wise distribution"
export const MAIN_WIDGET_IDENTIFIER = "source_wise"
const FILTER_WIDGET_IDENTIFIER = "source^_wise"
const WIDGET_IDENTIFIER_GRAPH = "source_wise_detailed_insights_graph"
const WIDGET_IDENTIFIER_TABLE = "source_wise_detailed_insights_table"

const ADDITIONAL_FILTERS = [
  { globalKey: "sourceWiseSourceFilter", localKey: "source" },
  { globalKey: "sourceWiseCompareByFilter", localKey: "compareBy" },
  { globalKey: "sourceWiseMetricFilter", localKey: "metric" },
  { globalKey: "sourceWiseDatePeriod", localKey: "timeFilter" },
  { globalKey: "weekStartDay", localKey: "weekStartDay" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

export const buildQueryKey = ({
  advancedFilterOptions,
  filters,
  type = "graph"
}) => {
  if (!filters) return null

  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  const identifier = (() => {
    let id = MAIN_WIDGET_IDENTIFIER
    if (type === "graph") id = WIDGET_IDENTIFIER_GRAPH
    if (type === "table") id = WIDGET_IDENTIFIER_TABLE
    if (type === "filter") id = FILTER_WIDGET_IDENTIFIER
    id = `${id}_${type}}`
    return id
  })()

  if (type === "filter") return [identifier, filterMap]


  ADDITIONAL_FILTERS.forEach((item) => {
    if (filters[item.globalKey]) {
      filterMap[item.localKey] = filters[item.globalKey]
    }
  })

  return [identifier, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  type = "graph"
}) => {
  if (!filters) return null

  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions.map((item) => item.filter),
    "date"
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

  if (type === "filter") {
    filterMap["widgetFilter"] = FILTER_WIDGET_IDENTIFIER
  }

  return {
    filters: filterMap
  }
}

export const buildFilterProps = ({ filters, config }) => {
  if (!filters) return null

  const filterTargets = config?.filterTargets || []
  const metricFilters = ["sourceWiseCompareByFilter", "sourceWiseMetricFilter"]

  const filterProps = filterTargets.reduce((acc, item) => {
    if (!!filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    if (item.localKey === "metrics") {
      acc.metrics = [filters?.[metricFilters[1]]]
      acc.dimensions = [filters?.[metricFilters[0]]]
      acc.columns = [
        {
          key: filters?.[metricFilters[0]],
          label: filters?.[metricFilters[0] + "Column"] || ""
        },
        {
          key: filters?.[metricFilters[1]],
          label: ""
        }
      ]
    }
    return acc
  }, {})

  return filterProps
}

export const FILTER_CONFIG = {
  title: "",
  inputType: "radio",
  groupKey: "Attribute Group",
  labelKey: "Attribute Label",
  valueKey: "Attributes",
  groupSeparator: true,
  groupedFilters: true,
  filtersToUpdate: [
    {
      name: "sourceWiseSourceFilter",
    },
    {
      name: "sourceWiseCompareByFilter",
    },
    {
      name: "sourceWiseMetricFilter",
    },
  ],
  defaultFilters: [
    {
      name: "Joveo",
    },
    {
      name: "Campaign",
    },
    {
      name: "Clicks",
    }
  ],
}

export const WIDGET_CONFIG = {
  "showTitle": false,
  "optionSelection": false,
  "plotRatio": false,
  "legends": false,
  "viewMore": false,
  "xAxisKey": "Dynamic Dimension",
  "xAxisKeyType": "string",
  "multiColor": false,
  "filterTargets": [
    {
      "globalKey": "sourceWiseDatePeriod",
      "localKey": "timeFilter"
    },
    {
      "globalKey": "weekStartDay",
      "localKey": "weekStartDay"
    },
    {
      "localKey": "metrics"
    }
  ],
}

export const TABLE_CONFIG = {
  "pagination": false,
  "fillEmptyRows": true,
  "dynamicColumns": true,
  "dynamicRows": false,
  "columns": [
    {
      "title": "$$1",
      "key": "$$1",
    },
    {
      "title": "$$2",
      "key": "$$2",
      "type": "number"
    }
  ],
  "filterTargets": [
    {
      "localKey": "metrics"
    }
  ],
  "units": [
    {
      "name": "spend",
      "type": "currency"
    },
    {
      "name": "cta",
      "type": "percentage"
    },
    {
      "name": "cpc",
      "type": "currency"
    },
    {
      "name": "cpa",
      "type": "currency"
    },
    {
      "name": "cph",
      "type": "currency"
    },
    {
      "name": "ath",
      "type": "percentage"
    }
  ]
}

export const SOURCE_WISE_CONFIG_MAP = {
  title: TITLE,
  filterConfig: FILTER_CONFIG,
  config: {
    graph: WIDGET_CONFIG,
    table: TABLE_CONFIG,
  },
  components: {
    graph: CompareWidget,
    table: TableWidget
  },
  buildQueryKey,
  buildPayload,
  buildFilterProps,
  identifierKey: MAIN_WIDGET_IDENTIFIER,
  downloadedFileName: "Source wise distribution"
}
