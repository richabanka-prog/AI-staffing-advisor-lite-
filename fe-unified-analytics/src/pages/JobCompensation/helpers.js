import { PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants"
import {
  JOB_COMPENSATION_CONFIG_MAP,
  buildPayload as buildCompVsPayload,
  buildQueryKey as buildVsQueryKey
} from "./apiBuilder"

export const BETA_TEXT = "We are improving the way to calculate jobs compensation. If you have any feedback to share, "

export const getOrderedWidgets = (widgets) => {
  if (!widgets?.length) return []
  const orderedWidgets = [
    ...new Set(widgets.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = widgets
        .filter(widget => widget.widgetPosition.row === row)
        .map(widget => {
          const map = JOB_COMPENSATION_CONFIG_MAP
          const type = (() => {
            if (widget.widgetId.includes("compensation_by")) return "compare"
            if (widget.widgetId.includes("compensation_vs")) return "vs"
            if (widget.widgetId.includes("table")) return "table"
            return "graph"
          })()
          const component = map?.components?.[type]
          const config = map?.config?.[type]
          return {
            ...widget,
            ...map,
            widgetId: widget.widgetId,
            component,
            config
          }
        })
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildFilterPayload = ({
  filters,
  filterWidgetApiKey
}) => {
  if (!filters || !filterWidgetApiKey) {
    return {
      queryKey: null,
      payload: null,
    }
  }
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const config = JOB_COMPENSATION_CONFIG_MAP
  const payload = config?.buildPayload({ filters: filtersWithoutDb, type: "filter" })
  const queryKey = config?.buildQueryKey({ filters: filtersWithoutDb, type: "filter" })

  return {
    queryKey,
    payload,
    apiIdentifier: filterWidgetApiKey,
  }
}

export const buildPayload = ({
  filters,
  widgets = [],
}) => {
  if (!filters) return []

  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const productId = PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey
  const payload = Object.values(widgets).map((widget) => {
    const type = (() => {
      if (widget.widgetId.includes("compensation_by")) return "compare"
      if (widget.widgetId.includes("compensation_vs")) return "vs"
      if (widget.widgetId.includes("table")) return "table"
      return "graph"
    })()
    const payload = widget?.buildPayload({ filters: filtersWithoutDb, type })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, type })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled: true,
      productId,
    }
  })

  return payload;
}

export const buildVsPayload = ({
  filters,
  widgetId
}) => {
  if (!filters) return []

  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const productId = PROGRAMMATIC_IDENTIFIERS.apiIdentifierKey
  const payload = buildCompVsPayload({ filters: filtersWithoutDb, type: "vs" })
  const queryKey = buildVsQueryKey({ filters: filtersWithoutDb, type: "vs" })
  queryKey.push("total")

  return {
    queryKey,
    payload,
    apiIdentifier: widgetId,
    enabled: true,
    suffix: "total",
    productId,
  }
}

export const processVsData = ({ data, totalData }) => {
  if (!data?.length || !totalData?.length) return []

  return [
    ...data,
    ...totalData
  ]
}

export const parseDownloadedFile = ({ response, format: fileFormat, name }) => {
  const href = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', `${name}.${fileFormat}`)
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
