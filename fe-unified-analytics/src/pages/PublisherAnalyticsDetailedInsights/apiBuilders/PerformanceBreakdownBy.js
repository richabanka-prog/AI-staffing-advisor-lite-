import TableWidget from "../../../widgets/common/TableWidget";
import { LOOKER_FILTER_KEYS } from "../../../constants/AppConstants";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const WIDGET_IDENTIFIER = "sales_demo_performance_breakdown"

export const buildQueryKey = ({ advancedFilterOptions = [], filters }) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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

  return [WIDGET_IDENTIFIER, filterMap]
}

export const buildPayload = ({
  filters,
  advancedFilterOptions = []
}) => {
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...(advancedFilterOptions?.map((item) => item.filter) || []),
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

const performanceBreakdownByConfig = {
  showTitle: true,
  title: "Performance breakdown",
  bottomNote: "CPA through slots and postings is up to 30% higher, transitioning to performance publishers can optimize spending and lower recruitment costs.",
  filterTargets: [],
  enableSearch: false,
  columns: [
    { title: "Publisher Name", key: "Publisher Name", type: "text", size: 200 },
    { title: "Type", key: "Publisher Bid Type", type: "text", size: 100 },
    { title: "Clicks", key: "Clicks", type: "number", size: 100 },
    { title: "Applies", key: "Applies", type: "number", size: 100 },
    { title: "Hires", key: "Hires", type: "number", size: 100 },
    { title: "CPC", key: "CPC", type: "currency", size: 100 },
    { title: "CPA", key: "CPA", type: "currency", size: 100 },
    { title: "CPH", key: "CPH", type: "currency", size: 100 },
    { title: "Spend", key: "Spend", type: "currency", size: 100 },
  ]
}

export const PERFORMANCE_BREAKDOWN_BY_CONFIG_MAP = {
  buildFilterProps,
  buildPayload,
  buildQueryKey,
  identifierKey: WIDGET_IDENTIFIER,
  Component: TableWidget,
  downloadedFileName: "Performance Breakdown",
  config: performanceBreakdownByConfig
}
