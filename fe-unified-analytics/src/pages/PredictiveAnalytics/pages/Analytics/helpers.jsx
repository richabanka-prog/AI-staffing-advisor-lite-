import OverviewWidget from "./widgets/Overview";
import TimeProbability from "./widgets/TimeProbability";
import SourcePerformanceBreakdown from "./widgets/SourcePerformanceBreakdown";
import RegionalPerformanceAnalysis from "./widgets/RegionalPerformanceAnalysis";
import BreakdownBy from "./widgets/BreakdownBy";
import Table from "./widgets/Table";
import TopHealth from "./widgets/TopHealth";
import HiringFunnel from "./widgets/HiringFunnel";
import Heatmap from "./widgets/Heatmap";
import InsightsOverview from "./widgets/InsightsOverview";
import ScatterPlot from "./widgets/ScatterPlot";

import { parseData } from "./dataParsers";
import {
  OVERVIEW_CONFIG_MAP,
  PERFORMANCE_ANALYSIS_CONFIG_MAP,
  TIME_PROBABILITY_CONFIG_MAP,
  SOURCE_PERFORMANCE_CONFIG_MAP,
  BREAKDOWN_BY_CONFIG_MAP,
  TOP_HEALTH_CONFIG_MAP,
  INSIGHTS_RECOMMENDATIONS_CONFIG_MAP,
  HEALTH_DISTRIBUTION_CONFIG_MAP,
  BREAKDOWN_TABLE_CONFIG_MAP
} from "./apiBuilders";

const WIDGET_LOCAL_FILTERS = {
  campaignOverviewBy: "Segment 1",
  campaignOverviewSegment: "Segment 1",
  compareBy: "campaign",
  performanceBy: "campaign",
  performancePeriod: "day",
  performanceBreakdownBy: "",
  performanceBreakdownSegment: ""
}

export const WIDGETS_CONFIG_MAP = {
  [OVERVIEW_CONFIG_MAP.identifierKey]: OVERVIEW_CONFIG_MAP,
  [TIME_PROBABILITY_CONFIG_MAP.identifierKey]: TIME_PROBABILITY_CONFIG_MAP,
  [PERFORMANCE_ANALYSIS_CONFIG_MAP.identifierKey]: PERFORMANCE_ANALYSIS_CONFIG_MAP,
  [SOURCE_PERFORMANCE_CONFIG_MAP.identifierKey]: SOURCE_PERFORMANCE_CONFIG_MAP,
  [BREAKDOWN_BY_CONFIG_MAP.identifierKey]: BREAKDOWN_BY_CONFIG_MAP,
  [TOP_HEALTH_CONFIG_MAP.identifierKey]: TOP_HEALTH_CONFIG_MAP,
  [INSIGHTS_RECOMMENDATIONS_CONFIG_MAP.identifierKey]: INSIGHTS_RECOMMENDATIONS_CONFIG_MAP,
  [HEALTH_DISTRIBUTION_CONFIG_MAP.identifierKey]: HEALTH_DISTRIBUTION_CONFIG_MAP,
  [BREAKDOWN_TABLE_CONFIG_MAP.identifierKey]: BREAKDOWN_TABLE_CONFIG_MAP,
}

export const getAdvancedFilterOptions = () => [
  { id: 1, name: "Job type", field: "ORDER_TYPE" },
  {
    id: 9, name: "Source type", field: "ORDER_TYPE", expandable: true, options: [
      { id: 1, name: "Sponsored", field: "ORDER_TYPE" },
      { id: 2, name: "Non sponsored", field: "ORDER_TYPE" },
    ]
  },
  { id: 2, name: "Source name", field: "SOURCE" },
  { id: 3, name: "Region", field: "REGION" },
  { id: 4, name: "Cost centre", field: "COST_CENTER" },
  { id: 5, name: "Branch", field: "BRANCH_NAME" },
  { id: 6, name: "Location", field: "ORDER_CITY" },
  { id: 7, name: "Client", field: "jobgroupName" },
  { id: 8, name: "Recruiter", field: "RECRUITER_OWNER_EMAIL" },
  { id: 10, name: "Risk level", field: "JOB_GROUP_NAME" },
  { id: 11, name: "Fill probability", field: "ORDER_TITLE" },
  { id: 12, name: "Time to fill", field: "ORDER_DESCRIPTION" },
];

export const getLocalFilters = (campaigns) => {
  return {
    ...WIDGET_LOCAL_FILTERS,
    campaigns,
    campaignOverviewBy: campaigns?.length ? campaigns[0]?.key : "",
    campaignOverviewSegment: campaigns?.length ? campaigns[0]?.value : "",
    performanceBreakdownBy: "campaign",
    performanceBreakdownSegment: "Campaign",
  }
}

// export const getAdvancedFilterOptions = (campaigns) => {
//   if (!campaigns?.length) return []
//   const options = campaigns.map((item) => ({
//     id: item.key,
//     name: item.value,
//     enabled: true,
//     field: item.key,
//     key: item.key,
//     filter: item.key,
//   }))
//   return options
// }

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
            // config: JSON.parse(widget.widgetConfig || "{}")
            // config: map?.config || {}
          }
        })
      return columns.sort((a, b) => a.widgetPosition.column - b.widgetPosition.column)
    })
  return orderedWidgets
}

export const buildPayload = ({
  filters,
  advancedFilterOptions,
  widgets = [],
  enabled = true,
  suffix = ""
}) => {
  const { dashboardId, filterId, ...filtersWithoutDb } = filters
  const payload = Object.values(widgets).map((widget) => {
    const payload = widget?.buildPayload({ filters: filtersWithoutDb, advancedFilterOptions })
    const queryKey = widget?.buildQueryKey({ filters: filtersWithoutDb, advancedFilterOptions, suffix })

    return {
      queryKey,
      payload,
      apiIdentifier: widget?.widgetId,
      enabled,
      suffix
    }
  })

  return payload;
}

export const WIDGETS = [
  [
    {
      widgetId: "overview",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: OverviewWidget,
      data: parseData("overview")
    },
    {
      widgetId: "time-probability",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: TimeProbability,
      data: parseData("time-probability")
    },
    {
      widgetId: "insights-overview",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightsOverview,
      data: parseData("insights-overview")
    },
    {
      widgetId: "top-health",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: TopHealth,
      data: parseData("top-health")
    },
  ],
  [
    {
      widgetId: "heatmap",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: Heatmap,
      data: parseData("heatmap")
    },
  ],
  [
    {
      widgetId: "breakdown-by",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: BreakdownBy,
      data: parseData("breakdown-by")
    },
  ],
  [
    {
      widgetId: "scatter-plot",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: ScatterPlot,
      data: parseData("scatter-plot")
    },
  ],
  // [
  //   {
  //     widgetId: "regional-performance-analysis",
  //     widgetPosition: {
  //       width: 1,
  //       height: 1,
  //     },
  //     Component: RegionalPerformanceAnalysis,
  //     data: parseData("regional-performance-analysis")
  //   },
  // ],
  [
    {
      widgetId: "source-performance-breakdown",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: SourcePerformanceBreakdown,
      data: parseData("source-performance-breakdown")
    },
    {
      widgetId: "hiring-funnel",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: HiringFunnel,
      data: parseData("hiring-funnel")
    },
  ],
  [
    {
      widgetId: "table",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: Table,
      data: parseData("table")
    },
  ],
]