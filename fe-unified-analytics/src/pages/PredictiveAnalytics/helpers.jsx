import OverviewWidget from "./widgets/Overview";
import TimeProbability from "./widgets/TimeProbability";
import SourcePerformanceBreakdown from "./widgets/SourcePerformanceBreakdown";
import RegionalPerformanceAnalysis from "./widgets/RegionalPerformanceAnalysis";
import BreakdownBy from "./widgets/BreakdownBy";
import JobTypeBreakdown from "./widgets/JobTypeBreakdown";
import InsightsRecommendations from "./widgets/InsightsRecommendations";

import { parseData } from "./dataParsers";

import data from "./data.json";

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
      widgetId: "job-type-breakdown",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: JobTypeBreakdown,
      data: parseData("job-type-breakdown")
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
      widgetId: "breakdown-by",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: BreakdownBy,
      data: parseData("breakdown-by")
    },
  ],
]