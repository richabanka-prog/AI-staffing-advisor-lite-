export const summaryConfig = {
  showTitle: true,
  title: "Summary",

  metrics: [
    {
      title: "Time to fill",
      metricKey: "Time to Fill",
      diffKey: "Time to Fill Diff",
      type: "days",
      showTrend: true,
      diffType: "reverse",
      showIcon: true,
    },
    {
      title: "Fill rate",
      metricKey: "Fill rate (%)",
      diffKey: "Fill Rate Diff",
      type: "percentage",
      showTrend: true,
      diffType: "normal",
      showIcon: true,
    },
    {
      title: "Time to hire",
      metricKey: "Time to Hire",
      diffKey: "Time to Hire Diff",
      type: "days",
      showTrend: true,
      diffType: "reverse",
      showIcon: true,
    },
    {
      title: "Apply to hire conversion",
      metricKey: "Apply to Hire (%)",
      diffKey: "Apply to Hire Diff",
      type: "percentage",
      showTrend: true,
      diffType: "normal",
      showIcon: true,
    },
  ],
};

export const hiringPipelineConfig = {
  showTitle: true,
  title: "Current hiring pipeline",
  stats: {
    show: true,
    items: [
      {
        title: "Current open requisitions",
        key: "Job Count",
        type: "number",
      },
      {
        title: "Active candidates",
        key: "Active Candidates",
        type: "number",
        sum: true,
      },
      {
        title: "Estimated hires in next 30 days",
        key: "Estimate Hire",
        type: "number",
        sum: true,
      },
    ],
  },
  table: {
    columns: [
      {
        title: "Stage",
        key: "Hiring Stage",
      },
      {
        title: "Candidates",
        key: "Candidates",
        type: "number",
      },
      {
        title: "Percentage of active candidates",
        key: "Active Candidate Percent",
        type: "percentage",
      },
      {
        title: "Average time in stage",
        key: "Average time in stage",
        type: "time",
      },
    ],
  },
};

export const filterConfig = {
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

export const historicHiringFunnelConfig = {
  title: "Hiring funnel",
  showTitle: true,
  funnelConfig: {
    isWidgetCombined: true,
    showTitle: false,
    // showLogScale: true,
    viewMore: false,
    dataConfig: {
      titleKey: "Attribute",
      statKey: "Attribute Values",
      conversionKey: "Conversion from previous state",
      dropKey: "Drop from previous state",
    },
  },
  timeToFillConfig: {
    isWidgetCombined: true,
    timeToFillKey: "Average time in stage",
    showTitle: true,
    title: "Time taken in each step",
    dataConfig: {
      titleKey: "Attribute",
      statKey: "Attribute Values",
      conversionKey: "Conversion from previous state",
      dropKey: "Drop from previous state",
    },
  },
};

export const applicantOverviewConfig = {
  title: "Applicants overview by",
  showTitle: true,
  mapConfig: {
    showTitle: false,
    showLegends: false,
    optionSelection: true,
    countrySelection: false,
    countryKey: "Country",
    stateKey: "State",
    hcKey: "Hc Key",
    countries: [{ key: "United States", display: "United States" }],
  },
  tableConfig: {
    columns: [
      { title: "Location", key: "State", size: 120, type: "string" },
      {
        title: "Applicants",
        key: "Applicants",
        size: 100,
        type: "number",
        highlight: false,
        highlightThreshold: 150,
      },
      { title: "Hired", key: "Hired", size: 80, type: "number" },
      { title: "Hired%", key: "Hired Percent", size: 90, type: "percentage" },
      { title: "Rejected", key: "Rejected", size: 90, type: "number" },
      { title: "Rejected%", key: "Rejected Percent", size: 100, type: "percentage" },
      { title: "Withdrew", key: "Withdrew", size: 90, type: "number" },
    ],
  },
};

export const hiringFunnelTableConfig = {
  title: "Hiring funnel",
  showTitle: true,
  columns: [
    { title: "Location", key: "Location", size: 250, type: "string" },
    { title: "Applicants", key: "Applicants", size: 120, type: "number" },
    { title: "Hired", key: "Hired", size: 120, type: "number" },
    { title: "Hired%", key: "Hired%", size: 120, type: "percentage" },
    { title: "Rejected", key: "Rejected", size: 120, type: "number" },
    { title: "Rejected%", key: "Rejected%", size: 120, type: "percentage" },
    { title: "Withdrew", key: "Withdrew", size: 120, type: "number" },
  ],
};

export const socialPerformanceConfig = {
  title: "Social performance",
  showTitle: true,
  columns: [
    { title: "Metric", key: "Metric", size: 250, type: "string" },
    { title: "Value", key: "Value", size: 120, type: "number" },
  ],
};
