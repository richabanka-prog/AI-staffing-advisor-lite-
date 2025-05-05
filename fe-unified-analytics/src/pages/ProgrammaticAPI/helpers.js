export const WIDGETS = {
  OVERVIEW: "overview",
  SPEND_ANALYSIS: "spendAnalysis",
  HIRE_FUNNEL: "hiringFunnel",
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

export const buildPayload = ({
  filters,
  widgets = WIDGETS
}) => {
  const payload = Object.values(widgets).map((widget) => {
    return {
      queryKey: widget,
      payload: null,
      filters
    }
  })

  return payload;
}