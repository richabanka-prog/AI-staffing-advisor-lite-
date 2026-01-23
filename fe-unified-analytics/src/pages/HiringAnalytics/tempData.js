export const summaryConfig = {
  showTitle: true,
  title: "Summary",

  metrics: [
    {
      title: "Time to fill",
      metricKey: "Time to Fill",
      diffKey: "Time to Fill Diff",
      suffix: "DAYS",
      type: "string",
      showTrend: true,
      diffType: "reverse",
      showIcon: false,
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
      suffix: "DAYS",
      type: "string",
      showTrend: true,
      diffType: "normal",
      showIcon: false,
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
        title: "Current open req",
        key: "Job Count",
        type: "number",
      },
      {
        title: "Active candidates",
        key: "Active Candidates",
        type: "number",
        sum: true
      },
      {
        title: "Estimate hire in next 30 days",
        key: "Estimate Hire",
        type: "number",
        sum: true
      },
    ],
  },
  table: {
    columns: [
      {
        "title": "Stage",
        key: "Hiring Stage"
      },
      {
        "title": "Candidates",
        key: "Candidates",
        type: "number"
      },
      {
        "title": "Percentage of active candidates",
        key: "Active Candidates",
        // type: "percentage"
      },
      {
        "title": "Average time in stage",
        key: "Average time in stage",
        type: "time"
      }
    ]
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
    showLogScale: false,
    viewMore: false,
    dataConfig: {
      titleKey: "Attribute",
      statKey: "Attribute Values",
      conversionKey: "Conversion from previous state",
      dropKey: "Drop from previous state"
    }
  },
  timeToFillConfig: {
    isWidgetCombined: true,
    timeToFillKey: "Average time in stage",
    showTitle: true,
    title: "Time taken in each step",
    "dataConfig": {
      titleKey: "Attribute",
      statKey: "Attribute Values",
      conversionKey: "Conversion from previous state",
      dropKey: "Drop from previous state"
    }
  }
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
    countries: [
      { key: "United States", display: "United States" },
    ],
  },
  tableConfig: {
    columns: [
      { title: "Location", key: "State", size: 120, type: "string" },
      { title: "Applicants", key: "Applicants", size: 100, type: "number", highlight: true, highlightThreshold: 150 },
      { title: "Hired", key: "Hired", size: 80, type: "number" },
      { title: "Hired%", key: "Hired Percent", size: 90, type: "percentage" },
      { title: "Rejected", key: "Rejected", size: 90, type: "number" },
      { title: "Rejected%", key: "Rejected Percent", size: 100, type: "percentage" },
      { title: "Withdrew", key: "Withdrew", size: 90, type: "number" },
    ],
  }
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

export const socialPerformanceData = [
  [
    {
      "career_site_events.event_source": {
        "value": "CRM"
      },
      "visitors_info.total_visitors": {
        "value": 267,
        "filterable_value": "267.0"
      }
    },
    {
      "career_site_events.event_source": {
        "value": "Direct"
      },
      "visitors_info.total_visitors": {
        "value": 8205,
        "rendered": "8,205",
        "filterable_value": "8205.0"
      }
    },
    {
      "career_site_events.event_source": {
        "value": "Organic"
      },
      "visitors_info.total_visitors": {
        "value": 13801,
        "rendered": "13,801",
        "filterable_value": "13801.0"
      }
    },
    {
      "career_site_events.event_source": {
        "value": "Programmatic"
      },
      "visitors_info.total_visitors": {
        "value": 1108,
        "rendered": "1,108",
        "filterable_value": "1108.0"
      }
    },
    {
      "career_site_events.event_source": {
        "value": "Social"
      },
      "visitors_info.total_visitors": {
        "value": 155,
        "filterable_value": "155.0"
      }
    }
  ]
];

export const socialPerformanceConfig = {
  title: "Social performance",
  showTitle: true,
  columns: [
    { title: "Metric", key: "Metric", size: 250, type: "string" },
    { title: "Value", key: "Value", size: 120, type: "number" },
  ],
};