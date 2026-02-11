import {
  ActiveCampaignsData,
  CandidatesReachedData,
  ApplicationsData,
  AvgCostPerHireData,
  ReEngagementOpportunityConfig,
  CampaignVsOrganicConfig,
  HiringFunnelData,
  HiringFunnelConfig,
  PerformanceData,
  PerformanceConfig,
  SourceAttributionData,
  SourceAttributionConfig,
  BreadownByTableData,
  ReEngagementData,
  ReEngagementConfig,
  WeeklyTrendData,
  WeeklyTrendConfig,
} from "../../Data/campaigns";

import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import StatCardWidget from "../../Widgets/Common/StatCard";
import LineWithColumnChart from "../../Widgets/Common/LineWithColumnChart";
import ColumnChart from "../../Widgets/Common/ColumnChart";
import BarChart from "../../Widgets/Common/BarChart";
import InsightWidget from "../../Widgets/Common/Insight";

export const SUMMARY_WIDGET = [
  [
    {
      widgetId: "active-campaigs",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: ActiveCampaignsData,
    },
    {
      widgetId: "candidates-reached",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: CandidatesReachedData,
    },
    {
      widgetId: "applications",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: ApplicationsData,
    },
    {
      widgetId: "avg-cost-per-hire",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: AvgCostPerHireData,
    },
  ],
];

export const INSIGHT_WIDGETS = [
  [
    {
      widgetId: "re-engagement-opportunity",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: ReEngagementOpportunityConfig,
    },
    {
      widgetId: "campaign-vs-organic",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: CampaignVsOrganicConfig,
    },
  ],
];

export const INTERVIEW_FUNNEL_WIDGETS = [
  [
    {
      widgetId: "hiring-funnel",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: HiringFunnelWidget,
      data: HiringFunnelData,
      config: HiringFunnelConfig,
    },
  ],
]

export const PERFORANCE_AND_SOURCE_ATTRIBUTION_WIDGETS = [
  [
    {
      widgetId: "performance",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: ColumnChart,
      data: PerformanceData,
      config: PerformanceConfig,
    },
    {
      widgetId: "source-attribution",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: BarChart,
      data: SourceAttributionData,
      config: SourceAttributionConfig,
    },
  ],
];

export const TABLE_WIDGET = [
  [
    {
      widgetId: "breakdown-by",
      widgetPosition: {
        width: "50em",
        height: 1,
      },
      Component: SimpleTableWidget,
      data: BreadownByTableData,
    },
  ],
  [
    {
      widgetId: "re-engagement",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: ColumnChart,
      data: ReEngagementData,
      config: ReEngagementConfig,
    },
    {
      widgetId: "weekly-trend",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: LineWithColumnChart,
      data: WeeklyTrendData,
      config: WeeklyTrendConfig,
    },
  ],
];
