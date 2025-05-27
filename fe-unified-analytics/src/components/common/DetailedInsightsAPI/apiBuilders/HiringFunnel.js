import HiringFunnelWidget from "../../../../widgets/Programmatic/HiringFunnelWidget";
import TableWidget from "../../../../widgets/Programmatic/TableWidget";

import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";

const TITLE = "Hiring funnel"
export const MAIN_WIDGET_IDENTIFIER = "hiring_funnel"
const FILTER_WIDGET_IDENTIFIER = "hiringfunnel"
const WIDGET_IDENTIFIER_GRAPH = "hiring_funnel_detailed_insights_graph"
const WIDGET_IDENTIFIER_TABLE = "hiring_funnel_detailed_insights_table"

const ADDITIONAL_FILTERS = [
  { globalKey: "hiringFunnelFilter", localKey: "statSelection" },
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

  const rows = Object.keys(filters).filter(key => key.startsWith("row") && !!filters[key])
  rows.forEach((row, index) => {
    filterMap[`row${index + 1}`] = filters[row]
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

  const filterProps = filterTargets.reduce((acc, item) => {
    if (!!filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  return filterProps
}

export const FILTER_CONFIG = {
  title: "Funnel metrics",
  inputType: "checkbox",
  maxSelection: 8,
  selectionText: "Maximum selection : 8",
  dragAndDrop: true,
  combineFilterValues: true,
  getInitFiltersFromData: true,
  updateFilterOnLoad: true,
  groupKey: "Attribute Group",
  labelKey: "Attribute Label",
  valueKey: "Attributes",
  filtersToUpdate: [
    {
      name: "hiringFunnelFilter",
    },
  ],
};

export const WIDGET_CONFIG = {
  showTitle: true,
  title: "Hiring funnel",
  viewMore: false,
  showLogScale: true,
  "currencyKey": "Currency",
  dataConfig: {
    "titleKey": "Metric",
    "statKey": "Value",
    "conversionKey": "Conversion from previous state",
    "dropKey": "Drop from previous state"
  },
  filterTargets: [
    { globalKey: "hiringFunnelFilter", localKey: "sortOrder" },
  ]
};

export const TABLE_CONFIG = {
  pagination: false,
  fillEmptyRows: true,
  maxRows: 8,
  dynamicRows: true,
  dynamicColumns: false,
  currencyKey: "Currency",
  columns: [
    {
      title: "Funnel metric",
      key: "Metric",
    },
    {
      title: "Number of events",
      key: "Value",
      type: "number"
    },
    {
      title: "Cost per event",
      key: "Cost Per Event",
      type: "currency",
    },
    {
      title: "Drop from previous stage",
      key: "Drop from previous state",
      type: "percentage",
      convertToPercentage: true
    },
    {
      title: "Conversion from previous stage",
      key: "Conversion from previous state",
      type: "percentage",
      convertToPercentage: true
    },
  ],
};



export const HIRING_FUNNEL_CONFIG_MAP = {
  title: TITLE,
  filterConfig: FILTER_CONFIG,
  config: {
    graph: WIDGET_CONFIG,
    table: TABLE_CONFIG,
  },
  components: {
    graph: HiringFunnelWidget,
    table: TableWidget
  },
  buildQueryKey,
  buildPayload,
  buildFilterProps,
  identifierKey: MAIN_WIDGET_IDENTIFIER,
  downloadedFileName: "Hiring funnel"
}
