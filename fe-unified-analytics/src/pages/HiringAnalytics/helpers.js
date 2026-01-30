import {
  hiringPipelineConfig,
  historicHiringFunnelConfig,
  summaryConfig,
  applicantOverviewConfig,
} from "./tempData";
import SummaryWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/SummaryWidget";
import HiringPipelineWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/HiringPipelineWidget";
import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import HistoricHiringFunnelWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/HistoricHiringFunnelWidget";
import ApplicantOverviewWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/ApplicantOverviewWidget";
import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

const FUNNEL_WIDGET_IDENTIFIER = "sales_demo_historic_hiring_funnel"
const PIPELINE_WIDGET_IDENTIFIER = "sales_demo_current_hiring_pipeline"

export const DOWNLOAD_FORMAT_OPTIONS = [
  {
    name: "Excel spreadsheet",
    value: "xlsx"
  },
  {
    name: "TXT (Tab Separated Values)",
    value: "txt"
  },
  {
    name: "CSV",
    value: "csv"
  },
  {
    name: "JSON",
    value: "json"
  },
  {
    name: "HTML",
    value: "html"
  },
  {
    name: "Markdown",
    value: "md"
  },
]

export const parseDownloadedFile = ({ response, format: fileFormat, name }) => {
  const href = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', `${name}.${fileFormat}`)
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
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

export const getOrderedWidgets = (widgets) => {
  if (!widgets?.length) return []
  const configMap = HIRING_FUNNEL_DETAILED_INSIGHTS_WIDGETS.flatMap(row => row)
  const filteredWidgets = widgets
    .filter(widget => {
      const map = configMap.find(w => widget.widgetId.startsWith(w.widgetId))
      return !!map
    })
  const orderedWidgets = [
    ...new Set(filteredWidgets.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = filteredWidgets
        .filter(widget => widget.widgetPosition.row === row)
        .map(widget => {
          const map = configMap.find(w => widget.widgetId.startsWith(w.widgetId))
          return {
            ...widget,
            ...map,
            widgetId: widget.widgetId,
            config: {
              ...(map?.config || JSON.parse(widget.widgetConfig || "{}"))
            }
          }
        })
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildFilterPayload = ({
  filters,
  widgetId,
  advancedFilterOptions = [],
  filterWidgetApiKey
}) => {
  if (!filters) return null

  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  const rows = Object.keys(filters).filter(key => key.startsWith("row") && !!filters[key])
  rows.forEach((row, index) => {
    filterMap[`row${index + 1}`] = filters[row]
  })

  filterMap["widgetFilter"] = "hiringfunnel"

  return {
    queryKey: ["hiringfunnel", filterMap],
    payload: { filters: filterMap },
    apiIdentifier: filterWidgetApiKey
  }
}

export const buildQueryKeyForWidget = ({
  widgetId,
  advancedFilterOptions = [],
  filters,
  type = "graph"
}) => {
  if (!filters) return null

  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})

  if (widgetId.startsWith(FUNNEL_WIDGET_IDENTIFIER) || widgetId.startsWith(PIPELINE_WIDGET_IDENTIFIER)) {
    if (!filters?.hiringFunnelFilter) return null
    const rows = Object.keys(filters).filter(key => key.startsWith("row") && !!filters[key])
    rows.forEach((row, index) => {
      filterMap[`row${index + 1}`] = filters[row]
    })
    filterMap["statSelection"] = filters?.hiringFunnelFilter
    if (filters?.sortOrder) {
      filterMap["sortOrder"] = filters.sortOrder
    }
  }

  const identifier = (() => {
    let id = widgetId
    // if (type === "graph") id = WIDGET_IDENTIFIER_GRAPH
    // if (type === "table") id = WIDGET_IDENTIFIER_TABLE
    // if (type === "filter") id = FILTER_WIDGET_IDENTIFIER
    id = `${id}_${type}}`
    return id
  })()

  if (type === "filter") return [identifier, filterMap]

  // ADDITIONAL_FILTERS.forEach((item) => {
  //   if (filters[item.globalKey]) {
  //     filterMap[item.localKey] = filters[item.globalKey]
  //   }
  // })

  return [identifier, filterMap]
}

export const buildPayloadForWidget = ({
  filters,
  advancedFilterOptions = [],
  type = "graph",
  widgetId
}) => {
  if (!filters) return null

  const keys = [
    ...Object.values(LOOKER_FILTER_KEYS),
    ...advancedFilterOptions?.map((item) => item.filter),
    "date"
  ]

  const filterMap = keys.reduce((acc, key) => {
    if (filters[key]) {
      acc[key] = filters[key]
    }
    return acc
  }, {})
  if (widgetId.startsWith(FUNNEL_WIDGET_IDENTIFIER) || widgetId.startsWith(PIPELINE_WIDGET_IDENTIFIER)) {
    if (!filters?.hiringFunnelFilter) return null
    const rows = Object.keys(filters).filter(key => key.startsWith("row") && !!filters[key])
    rows.forEach((row, index) => {
      filterMap[`row${index + 1}`] = filters[row]
    })
    filterMap["statSelection"] = filters?.hiringFunnelFilter
  }

  // ADDITIONAL_FILTERS.forEach((item) => {
  //   if (filters[item.globalKey]) {
  //     filterMap[item.localKey] = filters[item.globalKey]
  //   }
  // })

  const rows = Object.keys(filters).filter(key => key.startsWith("row") && !!filters[key])
  rows.forEach((row, index) => {
    filterMap[`row${index + 1}`] = filters[row]
  })

  // if (type === "filter") {
  //   filterMap["widgetFilter"] = FILTER_WIDGET_IDENTIFIER
  // }

  return {
    filters: filterMap,
  }
}

export const buildPayload = ({
  filters,
  advancedFilterOptions = [],
  widgets = [],
  enabled
}) => {
  if (!filters || !widgets?.length) return []
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget) => {
    const payload = buildPayloadForWidget({ filters: filtersWithoutDb, advancedFilterOptions, type: widget.widgetId.includes("table") ? "table" : "graph", widgetId: widget?.widgetId })
    const queryKey = buildQueryKeyForWidget({ filters: filtersWithoutDb, advancedFilterOptions, type: widget.widgetId.includes("table") ? "table" : "graph", widgetId: widget?.widgetId })
    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled
    }
  })

  return payload;
}

export const processWidgetData = ({ data, filters, widget }) => {
  if (!data?.length || !widget) return []
  if (!!widget?.processWidgetData) {
    return widget?.processWidgetData({ data, config: widget.config, filters, type: widget.widgetId.includes("table") ? "table" : "graph" })
  }
  return data
}

export const HIRING_FUNNEL_DETAILED_INSIGHTS_WIDGETS = [
  [
    {
      widgetId: "sales_demo_hiring_summary",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SummaryWidget,
      // data: summaryData,
      config: summaryConfig,
      downloadedFileName: "Hiring Summary",
    },
    {
      widgetId: "sales_demo_current_hiring_pipeline",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: HiringPipelineWidget,
      // data: hiringPipelineData,
      config: hiringPipelineConfig,
      downloadedFileName: "Current Hiring Pipeline",
    }
  ],
  [
    {
      widgetId: "filter-widget",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: FilterWidget,
      // data: filterData,
      // config: filterConfig,
      // filters: filterWidgetSelections,
      dashboardId: "hiring-funnel-detailed-insights",
      onFilterChange: (filters) => {
      },
    },
    {
      widgetId: "sales_demo_historic_hiring_funnel",
      widgetPosition: {
        width: 4,
        height: 1,
      },
      Component: HistoricHiringFunnelWidget,
      // data: historicHiringFunnelData,
      config: historicHiringFunnelConfig,
      downloadedFileName: "Historic Hiring Funnel",
    }
  ],
  [
    {
      widgetId: "sales_demo_applicants_overview",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: ApplicantOverviewWidget,
      // data: applicantOverviewData,
      config: applicantOverviewConfig,
      downloadedFileName: "Applicants Overview",
    }
  ]
];
