import { OVERVIEW_CONFIG_MAP } from "../../constants/API/Programmatic/Overview";
import { SPEND_ANALYSIS_CONFIG_MAP } from "../../constants/API/Programmatic/SpendAnalysis";
import { HIRING_FUNNEL_CONFIG_MAP } from "../../constants/API/Programmatic/HiringFunnel";
import { COMPARISON_CONFIG_MAP } from "../../constants/API/Programmatic/Comparison";
import { TIME_DISTRIBUTION_CONFIG_MAP } from "../../constants/API/Programmatic/TimeDistribution";
import { GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP } from "../../constants/API/Programmatic/GeographicDistribution";
import { SOURCE_WISE_CONFIG_MAP } from "../../constants/API/Programmatic/SourceWise";
import { PUBLISHER_CONFIG_MAP } from "../../constants/API/Programmatic/Publisher";
import { PERIOD_OVER_PERIOD_CONFIG_MAP } from "../../constants/API/Programmatic/PeriodOverPeriod";
import { JOB_QUALITY_CONFIG_MAP } from "../../constants/API/Programmatic/JobQuality";
import { JOB_COMPENSATION_CONFIG_MAP } from "../../constants/API/Programmatic/JobCompensation";
import { PERFORMANCE_METRICS_CONFIG_MAP } from "../../constants/API/Programmatic/PerformanceMetrics";

export const WIDGETS = {
  OVERVIEW: OVERVIEW_CONFIG_MAP.identifierKey,
  SPEND_ANALYSIS: SPEND_ANALYSIS_CONFIG_MAP.identifierKey,
  HIRING_FUNNEL: HIRING_FUNNEL_CONFIG_MAP.identifierKey,
  COMPARE: COMPARISON_CONFIG_MAP.identifierKey,
  TIME: TIME_DISTRIBUTION_CONFIG_MAP.identifierKey,
  GEOGRAPHIC: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP.identifierKey,
  SOURCE_WISE: SOURCE_WISE_CONFIG_MAP.identifierKey,
  PUBLISHER: PUBLISHER_CONFIG_MAP.identifierKey,
  PERIOD_OVER_PERIOD: PERIOD_OVER_PERIOD_CONFIG_MAP.identifierKey,
  JOB_QUALITY: JOB_QUALITY_CONFIG_MAP.identifierKey,
  JOB_COMPENSATION: JOB_COMPENSATION_CONFIG_MAP.identifierKey,
  PERFORMANCE_METRICS: PERFORMANCE_METRICS_CONFIG_MAP.identifierKey
}

export const WIDGETS_CONFIG_MAP = {
  [WIDGETS.OVERVIEW]: OVERVIEW_CONFIG_MAP,
  [WIDGETS.SPEND_ANALYSIS]: SPEND_ANALYSIS_CONFIG_MAP,
  [WIDGETS.HIRING_FUNNEL]: HIRING_FUNNEL_CONFIG_MAP,
  [WIDGETS.COMPARE]: COMPARISON_CONFIG_MAP,
  [WIDGETS.TIME]: TIME_DISTRIBUTION_CONFIG_MAP,
  [WIDGETS.GEOGRAPHIC]: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  [WIDGETS.SOURCE_WISE]: SOURCE_WISE_CONFIG_MAP,
  [WIDGETS.PUBLISHER]: PUBLISHER_CONFIG_MAP,
  [WIDGETS.PERIOD_OVER_PERIOD]: PERIOD_OVER_PERIOD_CONFIG_MAP,
  [WIDGETS.JOB_QUALITY]: JOB_QUALITY_CONFIG_MAP,
  [WIDGETS.JOB_COMPENSATION]: JOB_COMPENSATION_CONFIG_MAP,
  [WIDGETS.PERFORMANCE_METRICS]: PERFORMANCE_METRICS_CONFIG_MAP
}

export const getWidgetConfigMap = (widgets) => {
  const map = {}
  widgets
    .forEach((widget) => {
      map[widget.widgetId] = {
        ...widget,
        ...WIDGETS_CONFIG_MAP[widget.widgetId],
        config: JSON.parse(widget.widgetConfig || "{}")
      }
    })
  const orderedWidgets = [
    ...new Set(Object.values(map).map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = widgets
        .filter(widget => widget.widgetPosition.row === row)
        .map(widget => ({
          ...widget,
          ...WIDGETS_CONFIG_MAP[widget.widgetId],
          config: JSON.parse(widget.widgetConfig || "{}")
        }))
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  console.log({ orderedWidgets })
  return orderedWidgets
}

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgets = []
}) => {
  const { dashboardId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget) => {
    // const config = WIDGETS_CONFIG_MAP[widget]
    const payload = widget?.buildPayload({ filters: filtersWithoutDb, advancedFilterOptions })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.identifierKey
    }
  })

  console.log({ payload })

  return payload;
}