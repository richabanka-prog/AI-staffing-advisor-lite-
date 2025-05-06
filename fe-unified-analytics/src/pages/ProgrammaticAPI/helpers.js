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
  OVERVIEW: "overview",
  SPEND_ANALYSIS: "spendAnalysis",
  HIRING_FUNNEL: "hiringFunnel",
  COMPARE: "compare",
  TIME: "time",
  GEOGRAPHIC: "geographic",
  SOURCE_WISE: "sourceWise",
  PUBLISHER: "publisher",
  PERIOD_OVER_PERIOD: "periodOverPeriod",
  JOB_QUALITY: "jobQuality",
  JOB_COMPENSATION: "jobCompensation",
  PERFORMANCE_METRICS: "performanceMetrics"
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

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgets = WIDGETS
}) => {
  const { dashboardId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget) => {
    const config = WIDGETS_CONFIG_MAP[widget]
    const payload = config?.buildPayload({ filters: filtersWithoutDb, advancedFilterOptions })
    const queryKey = config?.buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions })

    return {
      queryKey,
      payload,
    }
  })

  return payload;
}