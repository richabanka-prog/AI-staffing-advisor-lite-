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