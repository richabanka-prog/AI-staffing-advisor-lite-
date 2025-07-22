import OverviewWidget from "./widgets/Overview";
import TimeProbability from "./widgets/TimeProbability";
import SourcePerformanceBreakdown from "./widgets/SourcePerformanceBreakdown";
import RegionalPerformanceAnalysis from "./widgets/RegionalPerformanceAnalysis";
import BreakdownBy from "./widgets/BreakdownBy";
import Table from "./widgets/Table";
import InsightsRecommendations from "./widgets/InsightsRecommendations";
import HiringFunnel from "./widgets/HiringFunnel";


import { parseData } from "./dataParsers";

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
      widgetId: "source-performance-breakdown",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SourcePerformanceBreakdown,
      data: parseData("source-performance-breakdown")
    },
    {
      widgetId: "insights-recommendations",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightsRecommendations,
      data: parseData("insights-recommendations")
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
      widgetId: "hiring-funnel",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: HiringFunnel,
      data: parseData("hiring-funnel")
    },
  ],
  [
    {
      widgetId: "regional-performance-analysis",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: RegionalPerformanceAnalysis,
      data: parseData("regional-performance-analysis")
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