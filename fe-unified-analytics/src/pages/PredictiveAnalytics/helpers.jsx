import OverviewWidget from "./widgets/Overview";
import TimeProbability from "./widgets/TimeProbability";
import SourcePerformanceBreakdown from "./widgets/SourcePerformanceBreakdown";
import RegionalPerformanceAnalysis from "./widgets/RegionalPerformanceAnalysis";
import BreakdownBy from "./widgets/BreakdownBy";
// import Updates from "./widgets/Updates";
// import MyPerformance from "./widgets/MyPerformance";
// import SourcingConversion from "./widgets/SourcingConversion";
// import EngagementBreakdown from "./widgets/EngagementBreakdown";
// import BiasMonitor from "./widgets/BiasMonitor";
// import PeriodOverPeriod from "./widgets/PeriodOverPeriod";
// import ChannelBreakdown from "./widgets/ChannelBreakdown";
// import MissedOpportunities from "./widgets/MissedOpportunities";
// import Leaderboard from "./widgets/Leaderboard";


import data from "./data.json";

export const WIDGETS = [
  [
    {
      widgetId: "overview",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: OverviewWidget,
      data: data.overview
    },
    {
      widgetId: "time-probability",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: TimeProbability,
      data: data.time_probability
    },
    // {
    //   widgetId: "sourcer-performance-2",
    //   widgetPosition: {
    //     width: 3,
    //     height: 1,
    //   },
    //   Component: QualityEngagement,
    //   data: data.quality_and_engagement
    // },
    // {
    //   widgetId: "sourcer-performance-3",
    //   widgetPosition: {
    //     width: 3,
    //     height: 1,
    //   },
    //   Component: Updates,
    //   data: data.updates
    // },
  ],
  [
    {
      widgetId: "source-performance-breakdown",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SourcePerformanceBreakdown,
      data: data.source_performance_breakdown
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
  // [
  //   {
  //     widgetId: "sourcer-performance-7",
  //     widgetPosition: {
  //       width: 1,
  //       height: 1,
  //     },
  //     Component: EngagementBreakdown,
  //     data: data.engagement_breakdown
  //   },
  //   {
  //     widgetId: "sourcer-performance-8",
  //     widgetPosition: {
  //       width: 3,
  //       height: 1,
  //     },
  //     Component: PeriodOverPeriod,
  //     data: data.period_over_period
  //   },
  // ],
  // [
  //   {
  //     widgetId: "sourcer-performance-9",
  //     widgetPosition: {
  //       width: 1,
  //       height: 1,
  //     },
  //     Component: ChannelBreakdown,
  //     data: data.channel_breakdown
  //   },
  //   {
  //     widgetId: "sourcer-performance-10",
  //     widgetPosition: {
  //       width: 1,
  //       height: 1,
  //     },
  //     Component: MissedOpportunities,
  //     data: data.missed_talent_pool
  //   },
  // ],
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