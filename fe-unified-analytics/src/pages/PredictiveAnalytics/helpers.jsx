import OverviewWidget from "./widgets/Overview";
import TimeProbability from "./widgets/TimeProbability";
import SourcePerformanceBreakdown from "./widgets/SourcePerformanceBreakdown";
import RegionalPerformanceAnalysis from "./widgets/RegionalPerformanceAnalysis";
import BreakdownBy from "./widgets/BreakdownBy";
import JobTypeBreakdown from "./widgets/JobTypeBreakdown";
import InsightsRecommendations from "./widgets/InsightsRecommendations";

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
      data: data.overview
    },
    {
      widgetId: "time-probability",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: TimeProbability,
      data: data.time_probability
    },
    {
      widgetId: "source-performance-breakdown",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SourcePerformanceBreakdown,
      data: data.source_performance_breakdown
    },
    {
      widgetId: "insights-recommendations",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightsRecommendations,
      data: data.insights_recommendations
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
      data: data.job_type_breakdown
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
      data: data.regional_performance_analysis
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
      data: data.breakdown_by
    },
  ],
]