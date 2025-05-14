import { format } from "date-fns";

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

export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [SPEND_ANALYSIS_CONFIG_MAP.identifierKey]: SPEND_ANALYSIS_CONFIG_MAP,
  [HIRING_FUNNEL_CONFIG_MAP.identifierKey]: HIRING_FUNNEL_CONFIG_MAP,
  [COMPARISON_CONFIG_MAP.identifierKey]: COMPARISON_CONFIG_MAP,
  [TIME_DISTRIBUTION_CONFIG_MAP.identifierKey]: TIME_DISTRIBUTION_CONFIG_MAP,
  [GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP.identifierKey]: GEOGRAPHIC_DISTRIBUTION_CONFIG_MAP,
  [SOURCE_WISE_CONFIG_MAP.identifierKey]: SOURCE_WISE_CONFIG_MAP,
  [PUBLISHER_CONFIG_MAP.identifierKey]: PUBLISHER_CONFIG_MAP,
  [PERIOD_OVER_PERIOD_CONFIG_MAP.identifierKey]: PERIOD_OVER_PERIOD_CONFIG_MAP,
  [JOB_QUALITY_CONFIG_MAP.identifierKey]: JOB_QUALITY_CONFIG_MAP,
  [JOB_COMPENSATION_CONFIG_MAP.identifierKey]: JOB_COMPENSATION_CONFIG_MAP,
  [PERFORMANCE_METRICS_CONFIG_MAP.identifierKey]: PERFORMANCE_METRICS_CONFIG_MAP
}

export const getOrderedWidgets = (widgets) => {
  const orderedWidgets = [
    ...new Set(widgets.map(widget => widget.widgetPosition.row))
  ]
    .sort((a, b) => a - b)
    .map(row => {
      const columns = widgets
        .filter(widget => widget.widgetPosition.row === row)
        .map(widget => {
          const map = Object.keys(WIDGETS_CONFIG_MAP).find(key => widget.widgetId.startsWith(key))
          return {
            ...widget,
            ...WIDGETS_CONFIG_MAP[map],
            widgetId: widget.widgetId,
            config: JSON.parse(widget.widgetConfig || "{}")
          }
        })
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgets = []
}) => {
  const { dashboardId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb, advancedFilterOptions })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId
    }
  })

  return payload;
}

export const parseDownloadedFile = ({ response, format: fileFormat, name }) => {
  const date = format(new Date(), "dd-MM-yyyy")
  const href = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', `${name} report ${date}.${fileFormat}`)
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
