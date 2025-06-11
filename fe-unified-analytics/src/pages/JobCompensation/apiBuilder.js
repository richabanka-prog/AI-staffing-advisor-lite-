import JobCompensationCompareWidget from "../../widgets/Programmatic/JobCompensationCompareWidget";
import PublisherAnalysisWidget from "../../widgets/Programmatic/PublisherAnalysisWidget";
import TableWidget from "../../widgets/Programmatic/TableWidget";

import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

const TITLE = "Job compensation"
export const MAIN_WIDGET_IDENTIFIER = "job_compensation"
const FILTER_WIDGET_IDENTIFIER = "job^_compensation"
const WIDGET_IDENTIFIER_COMPENSATION_COMPARE = "job_compensation_detailed_insights_compensation_by"
export const WIDGET_IDENTIFIER_COMPENSATION_VS = "job_compensation_detailed_insights_compensation_vs_performance"
const WIDGET_IDENTIFIER_TABLE = "job_compensation_detailed_insights_table"

const ADDITIONAL_FILTERS = [
  { globalKey: "metric", localKey: "selectDimension" },
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

export const buildQueryKey = ({
  filters,
  type = "graph"
}) => {
  if (!filters) return null
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  const identifier = (() => {
    let id = MAIN_WIDGET_IDENTIFIER
    if (type === "compare") id = WIDGET_IDENTIFIER_COMPENSATION_COMPARE
    if (type === "vs") id = WIDGET_IDENTIFIER_COMPENSATION_VS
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
  type = "graph"
}) => {
  if (!filters) return null

  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filtersWithoutDb[key]) {
      acc[key] = filtersWithoutDb[key]
    }
    return acc
  }, {})

  ADDITIONAL_FILTERS.forEach((item) => {
    if (filtersWithoutDb[item.globalKey]) {
      filterMap[item.localKey] = filtersWithoutDb[item.globalKey]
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

  const filterProps = filterTargets.reduce((acc, item) => {
    if (!!filters[item.globalKey]) {
      acc[item.localKey] = filters[item.globalKey]
    }
    return acc
  }, {})

  filterProps.columns = [{
    key: filters.metric,
  }]

  return filterProps
}

export const FILTER_CONFIG = {
  title: "Compensation by",
  inputType: "radio",
  groupKey: "Attribute Group",
  labelKey: "Attribute Label",
  valueKey: "Attributes",
  showBetaFeature: true,
  betaText: ["We are improving the way to calculate jobs compensation. If you have any feedback to share, ", "Click here"],
  filtersToUpdate: [
    {
      name: "selectDimension",
    },
  ],
  defaultFilters: [
    {
      name: "Category",
    },
  ],
}

export const COMPARE_WIDGET_CONFIG = {
  "showTitle": true,
  "title": "Compensation by $$1",
  "optionSelection": false,
  "legends": true,
  "dataColumns": [
    {
      "name": "Paying more than market",
      "color": "#64B4F6",
      "key": "Paying more than market"
    },
    {
      "name": "Normal range",
      "color": "#87C88C",
      "key": "Normal range"
    },
    {
      "name": "Paying less than market",
      "color": "#F8B788",
      "key": "Paying less than market"
    },
    {
      "name": "No salary data",
      "color": "#DBDBDB",
      "key": "No salary data"
    }
  ],
  "viewMore": false,
  "xAxisKey": "Selected Dimension",
  "xAxisKeyType": "string",
  "yAxisTitle": "% of jobs",
  "filterTargets": [
    {
      "globalKey": "metric",
      "localKey": "metric"
    },
  ]
}

export const VS_WIDGET_CONFIG = {
  "showTitle": true,
  "title": "Compensation vs Performance",
  "viewMore": false,
  "multipleDropdowns": true,
  "publisherKey": "Publisher",
  "optionSelection": true,
  "addTotalRowInData": true,
  "isJobPerformancePieChart": true,
  "jobCountKey": "Total jobs",
  "valueKey2": "value2",
  "dimensionKey": "inbound_norm_jobs_and_stats.selected_dimension",
  "filterTargetKey": "inbound_norm_jobs_and_stats.select_dimension",
  "filterValueKey": "value",
  "legends": [
    {
      "name": "Paying more than market",
      "color": "#64B4F6",
      "key": "Paying more than market"
    },
    {
      "name": "Normal range",
      "color": "#87C88C",
      "key": "Normal range"
    },
    {
      "name": "Paying less than market",
      "color": "#F8B788",
      "key": "Paying less than market"
    },
    {
      "name": "No salary data",
      "color": "#DBDBDB",
      "key": "No salary data"
    }
  ],
  "isInitialDropdown": true,
  "selectAllOptionNames": {
    "Category": "All Categories",
    "City": "All Cities",
    "Country": "All Countries",
    "State": "All States",
    "Campaign": "All Campaigns",
    "Job group": "All Job Groups"
  },
  "options": [
    {
      "key": "CPA",
      "label": "CPA",
      "display": "CPA"
    },
    {
      "key": "CPC",
      "label": "CPC",
      "display": "CPC"
    },
    {
      "key": "CTA (%)",
      "label": "CTA%",
      "display": "CTA%"
    }
  ],
  "filterTargets": [
    {
      "globalKey": "metric",
      "localKey": "metric"
    },
  ]
}

export const TABLE_CONFIG = {
  "pagination": false,
  "fillEmptyRows": true,
  "maxRows": 8,
  "dynamicColumns": true,
  "dynamicRows": false,
  "currencyKey": "Currency",
  "columns": [
    {
      "title": "Job title",
      "key": "Job Title"
    },
    {
      "title": "$$1",
      "key": "$$1"
    },
    {
      "title": "Compensation",
      "key": "Compensation",
      "type": "annualCompensation"
    },
    {
      "title": "Median Market rate",
      "key": "Median Market rate",
      "type": "annualCompensation"
    },
    {
      "title": "Difference from median",
      "key": "Difference from median",
      "type": "compensationDifference"
    },
    {
      "title": "Distribution",
      "type": "link",
      "key": "Compensation"
    }
  ],
  "search": true,
  "searchPlaceholder": "Search by ",
  "searchFields": [
    {
      "key": "Job Title",
      "title": "Job Title"
    }
  ],
  "filterTargets": [
    {
      "globalKey": "metric", "localKey": "selectDimension"
    }
  ],
}

export const JOB_COMPENSATION_CONFIG_MAP = {
  title: TITLE,
  filterConfig: FILTER_CONFIG,
  config: {
    compare: COMPARE_WIDGET_CONFIG,
    vs: VS_WIDGET_CONFIG,
    table: TABLE_CONFIG,
  },
  components: {
    compare: JobCompensationCompareWidget,
    vs: PublisherAnalysisWidget,
    table: TableWidget
  },
  buildQueryKey,
  buildPayload,
  buildFilterProps,
  identifierKey: MAIN_WIDGET_IDENTIFIER,
  downloadedFileName: "Job compensation"
}
