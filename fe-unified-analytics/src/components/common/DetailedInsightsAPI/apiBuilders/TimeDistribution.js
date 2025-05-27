import TimeDistributionWidget from "../../../../widgets/Programmatic/TimeDistributionWidget"
import TableWidget from "../../../../widgets/Programmatic/TableWidget"

import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants"

const TITLE = "Time distribution"
const MAIN_WIDGET_IDENTIFIER = "time_distribution"
const FILTER_WIDGET_IDENTIFIER = "time"
const WIDGET_IDENTIFIER_GRAPH = "time_distribution_detailed_insights_graph"
const WIDGET_IDENTIFIER_TABLE = "time_distribution_detailed_insights_table"

const ADDITIONAL_FILTERS = [
  { globalKey: "timeDistributionFilter", localKey: "statsDisplayParameter" },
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
    filters: filterMap,
  }
}

export const buildFilterProps = ({ filters, config }) => {
  if (!filters) return null

  const filterTargets = config?.filterTargets || []
  const metricFilter = ["timeDistributionFilter"]

  const filterProps = filterTargets.reduce((acc, item) => {
    if (!!filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    if (item.localKey === "metrics") {
      acc.metric = filters?.[metricFilter]
      acc.columns = [filters?.[metricFilter]]
    }
    return acc
  }, {})

  return filterProps
}

export const FILTER_CONFIG = {
  title: "Performance metrics",
  inputType: "radio",
  groupKey: "Attribute Group",
  labelKey: "Attribute Label",
  valueKey: "Attributes",
  filtersToUpdate: [
    {
      name: "timeDistributionFilter",
    },
  ],
  defaultFilters: [
    {
      name: "Spend",
    },
  ],
}

export const WIDGET_CONFIG = {
  "showTitle": false,
  "title": "Time distribution on",
  "optionSelection": false,
  "viewMore": false,
  "timeSlotKey": "Time Split",
  "filterTargets": [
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
  "dynamicRows": false,
  "dynamicColumns": false,
  "dataTargetColumn": "Spend",
  "titleKey": "Dimension Selected",
  "currencyKey": "Currency",
  "columns": [
    {
      "title": "Time vs Day",
      "key": "Time Split",
    },
    {
      "title": "Sunday",
      "key": "Sunday",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Monday",
      "key": "Monday",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Tuesday",
      "key": "Tuesday",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Wednesday",
      "key": "Wednesday",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Thursday",
      "key": "Thursday",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Friday",
      "key": "Friday",
      "applyPrefix": true,
      "type": "number"
    },
    {
      "title": "Saturday",
      "key": "Saturday",
      "applyPrefix": true,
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

export const TIME_DISTRIBUTION_CONFIG_MAP = {
  title: TITLE,
  filterConfig: FILTER_CONFIG,
  config: {
    graph: WIDGET_CONFIG,
    table: TABLE_CONFIG,
  },
  components: {
    graph: TimeDistributionWidget,
    table: TableWidget
  },
  buildQueryKey,
  buildPayload,
  buildFilterProps,
  identifierKey: MAIN_WIDGET_IDENTIFIER,
  downloadedFileName: "Time distribution"
}
