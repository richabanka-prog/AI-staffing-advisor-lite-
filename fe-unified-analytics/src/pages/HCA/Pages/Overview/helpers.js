import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";
import OverviewWidget from "../../Widgets/Common/Overview";
import PerformanceWidget from "../../Widgets/OverviewWidgets/Perfomance";
import PerformanceOverviewWidget from "../../Widgets/Common/PerformanceOverview";
import SourceAttributionWidget from "../../Widgets/OverviewWidgets/SourceAttibution";
import WorkfrontTicketsWidget from "../../Widgets/Common/WorkfrontTickets";

import {
  BreadownByTableData,
  CampaignSummaryData,
  CESTeamResourceConfig,
  CESTeamResourceData,
  CrossDivisionConfig,
  CrossDivisionData,
  DivisionPerformanceAlertConfig,
  DivisionPerformanceAlertData,
  EventSummaryData,
  HardToFillConfig,
  HardToFillData,
  HiringFunnelConfig,
  HiringFunnelData,
  LandingPageSummaryData,
  OverviewConfig,
  OverviewData,
  PerformanceConfig,
  PerformanceData,
  PerformanceOverviewConfig,
  PerformanceOverviewData,
  SourceAttributionConfig,
  SourceAttributionData,
  WorkfrontConfig,
  WorkfrontData,
} from "../../Data/overviewData";
import DivisionPerformanceAlertWidget from "../../Widgets/OverviewWidgets/DivisionPerformance";
import InsightPieChartWidget from "../../Widgets/Common/InsightPieChart";
import InsightBarChartWidget from "../../Widgets/Common/InsightBarChart";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import SummaryWidget from "../../Widgets/OverviewWidgets/SummaryWidget";

export const SUMMARY_WIDGET = [
   [
      {
        widgetId: "campaign-summary",
        widgetPosition: {
          width: 1.5,
          height: 0.5,
        },
        Component: SummaryWidget,
        data: CampaignSummaryData,
      },
      {
        widgetId: "event-summary",
        widgetPosition: {
          width: 1.5,
          height: 0.5,
        },
        Component: SummaryWidget,
        data: EventSummaryData,
      },
      {
        widgetId: "landing-page-summary",
        widgetPosition: {
          width: 1.5,
          height: 0.5,
        },
        Component: SummaryWidget,
        data: LandingPageSummaryData,
    },
  ],
];

export const OVERVIEW_WIDGETS = [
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
        width: 2,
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
      Component: SourceAttributionWidget,
      data: SourceAttributionData,
      config: SourceAttributionConfig,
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

export const INSIGHT_WIDGETS = [
  [
    {
      widgetId: "division-performance-alert",
      widgetPosition: {
      //   width: "50em",
        height: 1,
      },
      Component: DivisionPerformanceAlertWidget,
      data: DivisionPerformanceAlertData,
      config: DivisionPerformanceAlertConfig,
    },
    {
      widgetId: "ces-team-resource",
      widgetPosition: {
        //  width: "200px",
        height: 1,
      },
      Component: InsightPieChartWidget,
      data: CESTeamResourceData,
      config: CESTeamResourceConfig,
    },
    {
      widgetId: "hard-to-fill-prediction-alert",
      widgetPosition: {
        //  width: "200px",
        height: 1,
      },
      Component: InsightPieChartWidget,
      data: HardToFillData,
      config: HardToFillConfig,
    },
    {
      widgetId: "cross-division-budget-optimization",
      widgetPosition: {
         width: "45rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: CrossDivisionData,
      config: CrossDivisionConfig,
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
];
