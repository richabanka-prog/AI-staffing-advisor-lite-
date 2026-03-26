import OverviewWidget from "./widgets/Overview";
import QualityEngagement from "./widgets/QualityEngagement";
import Updates from "./widgets/Updates";
import MyPerformance from "./widgets/MyPerformance";
import SourcingConversion from "./widgets/SourcingConversion";
import EngagementBreakdown from "./widgets/EngagementBreakdown";
import BiasMonitor from "./widgets/BiasMonitor";
import PeriodOverPeriod from "./widgets/PeriodOverPeriod";
import ChannelBreakdown from "./widgets/ChannelBreakdown";
import MissedOpportunities from "./widgets/MissedOpportunities";
import Leaderboard from "./widgets/Leaderboard";

import data from "./sarah_mitchell_individual_dashboard.json";

export const WIDGETS = [
  [
    {
      widgetId: "sourcer-performance-1",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: OverviewWidget,
      data: data.overview,
    },
    {
      widgetId: "sourcer-performance-2",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: QualityEngagement,
      data: data.quality_and_engagement,
    },
    {
      widgetId: "sourcer-performance-3",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: Updates,
      data: data.updates,
    },
  ],
  [
    {
      widgetId: "sourcer-performance-4",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: MyPerformance,
      data: data.my_performance,
    },
  ],
  [
    {
      widgetId: "sourcer-performance-5",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: SourcingConversion,
      data: data.sourcing_conversion,
    },
    {
      widgetId: "sourcer-performance-6",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: BiasMonitor,
      data: data.bias_monitor,
    },
  ],
  [
    {
      widgetId: "sourcer-performance-7",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: EngagementBreakdown,
      data: data.engagement_breakdown,
    },
    {
      widgetId: "sourcer-performance-8",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: PeriodOverPeriod,
      data: data.period_over_period,
    },
  ],
  [
    {
      widgetId: "sourcer-performance-9",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: ChannelBreakdown,
      data: data.channel_breakdown,
    },
    {
      widgetId: "sourcer-performance-10",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: MissedOpportunities,
      data: data.missed_talent_pool,
    },
  ],
  [
    {
      widgetId: "sourcer-performance-11",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: Leaderboard,
      data: data.leaderboard,
    },
  ],
];
