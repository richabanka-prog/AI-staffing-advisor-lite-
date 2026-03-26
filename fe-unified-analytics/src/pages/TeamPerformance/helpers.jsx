import OverviewWidget from "./widgets/Overview";
import SourcingSummaryWidget from "./widgets/SourcingSummary";
import QualityEngagement from "./widgets/QualityEngagment";
import SourceComparison from "./widgets/SourceComparison";
import SourcingQuality from "./widgets/SourcingQuality";
import CompareByDepartment from "./widgets/CompareByDepartment";
import EngagementBreakdown from "./widgets/EngagementBreakdown";
import BiasMonitor from "./widgets/BiasMonitor";
import MissedOpportunities from "./widgets/MissedOpportunities";
import ChannelBreakdown from "./widgets/ChannelBreakdown";
import PipelineRiskAlerts from "./widgets/PipelineRiskAlerts";
import PerformanceBreakdown from "./widgets/PerformanceBreakdown";

const WIDGETS = [
  [
    {
      widgetId: "team-performance-1",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: OverviewWidget,
      dataKey: "overview",
    },
    {
      widgetId: "team-performance-2",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: SourcingSummaryWidget,
      dataKey: "sourcing_summary",
    },
    {
      widgetId: "team-performance-3",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: QualityEngagement,
      dataKey: "quality_and_engagement",
    },
  ],
  [
    {
      widgetId: "team-performance-4",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SourceComparison,
      dataKey: "sourced_comparison",
    },
  ],
  [
    {
      widgetId: "team-performance-5",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: SourcingQuality,
      dataKey: "sourcing_quality",
    },
    {
      widgetId: "sourcer-performance-6",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: BiasMonitor,
      dataKey: "bias_monitor",
    },
  ],
  [
    {
      widgetId: "team-performance-9",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: EngagementBreakdown,
      dataKey: "engagement_breakdown",
    },
    {
      widgetId: "team-performance-10",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: CompareByDepartment,
      dataKey: "compare_by_department",
    },
  ],
  [
    {
      widgetId: "team-performance-11",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: ChannelBreakdown,
      dataKey: "channel_breakdown",
    },
    {
      widgetId: "team-performance-12",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: MissedOpportunities,
      dataKey: "missed_talent_pool",
    },
  ],
  [
    {
      widgetId: "team-performance-7",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: PipelineRiskAlerts,
      dataKey: "pipeline_risk_alerts",
    },
  ],
  [
    {
      widgetId: "sourcer-performance-11",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: PerformanceBreakdown,
      dataKey: "performance_breakdown",
    },
  ],
];

export const getWidgets = (data) => {
  return WIDGETS.map((row) => {
    return row.map((widget) => {
      return {
        ...widget,
        data: data[widget.dataKey],
      };
    });
  });
};
