import CompareWidget from "../../../../widgets/Programmatic/CompareWidget";
import TableWidget from "../../../../widgets/Programmatic/TableWidget";

import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { UNITS_CONFIG } from "../../../../constants/Units";

const TITLE = "Comparison analysis"
const MAIN_WIDGET_IDENTIFIER = "compare"
const FILTER_WIDGET_IDENTIFIER = "compare"
const WIDGET_IDENTIFIER_GRAPH = "compare_detailed_insights_graph"
const WIDGET_IDENTIFIER_TABLE = "compare_detailed_insights_table"

const ADDITIONAL_FILTERS = [
  { globalKey: "compareFilter1", localKey: "statsDisplayParameter1" },
  { globalKey: "compareFilter2", localKey: "statsDisplayParameter2" },
  { globalKey: "compareDatePeriod", localKey: "timeFilter" },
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

export const buildFilterProps = ({
  filters,
  config,
  type = "graph"
}) => {
  if (!filters) return null
  const filterTargets = config?.filterTargets || []
  const metricFilters = ["compareFilter1", "compareFilter2"]

  const filterProps = filterTargets.reduce((acc, item) => {
    if (!!filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    if (item.localKey === "metrics") {
      acc.metrics = [filters?.[metricFilters[0]], filters?.[metricFilters[1]]]
      acc.columns = [
        {
          key: filters?.[metricFilters[0]],
        },
        {
          key: filters?.[metricFilters[1]],
        }
      ]
    }
    return acc
  }, {})

  return filterProps
}

export const FILTER_CONFIG = {
  title: "Performance Metrics",
  maxSelection: 2,
  selectionText: "Select any 2 metrics",
  selectMax: true,
  inputType: "checkbox",
  groupKey: "Attribute Group",
  labelKey: "Attribute Label",
  valueKey: "Attributes",
  filtersToUpdate: [
    {
      name: "compareFilter1",
    },
    {
      name: "compareFilter2",
    },
  ],
  defaultFilters: [
    {
      name: "Clicks",
    },
    {
      name: "CPA",
    },
  ],
}

export const WIDGET_CONFIG = {
  "showTitle": false,
  "title": "Compare",
  "optionSelection": false,
  "plotRatio": true,
  "legends": true,
  "viewMore": false,
  "xAxisKey": "Date",
  "xAxisValueKey": "value",
  "currencyKey": "Currency",
  "xAxisKeyType": "date",
  "multiColor": false,
  "filterTargets": [
    {
      "globalKey": "compareDatePeriod",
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
  "timeFilter": true,
  "timeFilterUpdateKey": "compareDatePeriod",
}

export const TABLE_CONFIG = {
  "pagination": true,
  "fillEmptyRows": true,
  "dynamicColumns": true,
  "dynamicRows": false,
  "currencyKey": "Currency",
  "columns": [
    {
      "title": "Date",
      "key": "Date",
    },
    {
      "title": "$$1",
      "key": "$$1",
      "type": "number"
    },
    {
      "title": "$$2",
      "key": "$$2",
      "type": "number"
    },
    {
      "title": "$$1 vs $$2 ratio",
      "key": "Ratio",
      "type": "number"
    }
  ],
  "filterTargets": [
    {
      "localKey": "metrics"
    }
  ],
  "units": [...UNITS_CONFIG]
}

export const COMPARISON_CONFIG_MAP = {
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
  downloadedFileName: "Compare"
}
