import OverviewWidget from "../../Widgets/Common/Overview";
import PerformanceOverviewWidget from "../../Widgets/Common/PerformanceOverview";
import WorkfrontTicketsWidget from "../../Widgets/Common/WorkfrontTickets";

import {
   ActiveCampaignPerformanceSummaryConfig,
   ActiveCampaignPerformanceSummaryData,
   AttributionByConfig,
   AttributionByData,
   CampaignBreakdownTableData,
   HiringFunnelConfig,
   HiringFunnelData,
   OverviewConfig,
   OverviewData,
   PerformanceConfig,
   PerformanceData,
   PerformanceOverviewConfig,
   PerformanceOverviewData,
   WorkfrontConfig,
   WorkfrontData,
   YourCampaignAttributionConfig,
   YourCampaignAttributionData,
   YourSourceBudgetEfficiencyConfig,
   YourSourceBudgetEfficiencyData,
} from "../../Data/campaignData";

import AttributionByWidget from "../../Widgets/CampaignWidgets/Attribution";
import PerformanceWidget from "../../Widgets/CampaignWidgets/Perfomance";
import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";
import InsightBarChartWidget from "../../Widgets/Common/InsightBarChart";
import InsightPieChartWidget from "../../Widgets/Common/InsightPieChart";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";

export const CAMPAIGN_WIDGETS = [
  [
    {
      widgetId: "overview",
      widgetPosition: {
        width: 1.5,
        height: 1,
      },
      Component: OverviewWidget,
      data: OverviewData,
      config: OverviewConfig,
    },
    {
      widgetId: "performance",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: PerformanceOverviewWidget,
      data: PerformanceOverviewData,
      config: PerformanceOverviewConfig,
    },
    {
      widgetId: "workfront",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: WorkfrontTicketsWidget,
      data: WorkfrontData,
      config: WorkfrontConfig,
    },
  ],
  [
    {
      widgetId: "performance",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: PerformanceWidget,
      data: PerformanceData,
      config: PerformanceConfig,
    },
    {
      widgetId: "source-attribution",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: AttributionByWidget,
      data: AttributionByData,
      config: AttributionByConfig,
    },
  ],
  [
    {
      widgetId: "hiring-funnel",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: HiringFunnelWidget,
      data: HiringFunnelData,
      config: HiringFunnelConfig,
    },
  ],
];

export const CAMPAIGN_INSIGHT_WIDGETS = [
  [
    {
      widgetId: "hard-to-fill-prediction-alert",
      widgetPosition: {
      //   width: "20rem",
        height: 1,
      },
      Component: InsightPieChartWidget,
      data: YourCampaignAttributionData,
      config: YourCampaignAttributionConfig,
    },
    {
      widgetId: "cross-division-budget-optimization",
      widgetPosition: {
         // width: "20rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: YourSourceBudgetEfficiencyData,
      config: YourSourceBudgetEfficiencyConfig,
    },
    {
      widgetId: "active-campaign-performance-summary",
      widgetPosition: {
         width: "50rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: ActiveCampaignPerformanceSummaryData,
      config: ActiveCampaignPerformanceSummaryConfig,
    },
  ],
];

export const CAMPAIGN_TABLE_WIDGET = [
  [
    {
      widgetId: "campaign-breakdown",
      widgetPosition: {
        width: "50em",
        height: 1,
      },
      Component: SimpleTableWidget,
      data: CampaignBreakdownTableData
    },
  ],
];
