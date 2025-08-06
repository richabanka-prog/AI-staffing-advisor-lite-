import {
   ApplyConversionRateByKeywordConfig,
   ApplyConversionRateByKeywordData,
   HiringFunnelConfig,
   HiringFunnelData,
   LandingPageBreakdownData,
   NewVisitorsByKeywordConfig,
   NewVisitorsByKeywordData,
   OrphanedPageData,
   OverviewConfig,
   OverviewData,
   PerformanceOverviewConfig,
   PerformanceOverviewData,
   PriorityAlertConfig,
   PriorityAlertData,
   SourceAttributionConfig,
   SourceAttributionData,
   TrafficSourceSearchPerformanceConfig,
   TrafficSourceSearchPerformanceData,
   WorkfrontConfig,
   WorkfrontData,
   YourFacilityPagesPerformanceConfig,
   YourFacilityPagesPerformanceData
} from "../../Data/landingPage";
import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";
import InsightBarChartWidget from "../../Widgets/Common/InsightBarChart";
import InsightPieChartWidget from "../../Widgets/Common/InsightPieChart";
import OverviewWidget from "../../Widgets/Common/Overview";
import PerformanceOverviewWidget from "../../Widgets/Common/PerformanceOverview";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import WorkfrontTicketsWidget from "../../Widgets/Common/WorkfrontTickets";
import ApplyConversionRateWidget from "../../Widgets/LandingPageWidgets/ApplyConversionRate";
import LandingPageTableWidget from "../../Widgets/LandingPageWidgets/LandingPageTableWidget";
import NewVisitorsByKeywordWidget from "../../Widgets/LandingPageWidgets/NewVisitorsByKeyword";
import PageAnalysisWidget from "../../Widgets/LandingPageWidgets/PageAnalysisWidget";
import SourceAttributionWidget from "../../Widgets/LandingPageWidgets/SourceAttributionWidget";

export const LANDING_PAGE_WIDGETS = [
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
      widgetId: "orphanedPageAnalysis",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: PageAnalysisWidget,
      data: OrphanedPageData,
    },
    {
      widgetId: "sourceAttribution",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: SourceAttributionWidget,
      data: SourceAttributionData,
      config: SourceAttributionConfig,
    },
  ],
  [
    {
      widgetId: "newVisitorsByKeyword",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: NewVisitorsByKeywordWidget,
      data: NewVisitorsByKeywordData,
      config: NewVisitorsByKeywordConfig,
    },
    {
      widgetId: "applyConversionRateByKeyword",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: ApplyConversionRateWidget,
      data: ApplyConversionRateByKeywordData,
      config: ApplyConversionRateByKeywordConfig,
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

export const LANDING_PAGE_INSIGHT_WIDGETS = [
  [
    {
      widgetId: "facility-pages-performance",
      widgetPosition: {
        //  width: "200px",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: YourFacilityPagesPerformanceData,
      config: YourFacilityPagesPerformanceConfig,
    },
    {
      widgetId: "priority-alert",
      widgetPosition: {
        //  width: "200px",
        height: 1,
      },
      Component: InsightPieChartWidget,
      data: PriorityAlertData,
      config: PriorityAlertConfig,
    },
    {
      widgetId: "traffic-source-search-performance",
      widgetPosition: {
        //  width: "200px",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: TrafficSourceSearchPerformanceData,
      config: TrafficSourceSearchPerformanceConfig,
    },
  ],
];

export const LANDING_PAGE_TABLE_WIDGETS = [
  [
    {
      widgetId: "campaign-breakdown",
      widgetPosition: {
        width: "50em",
        height: 1,
      },
      Component: LandingPageTableWidget,
      data: LandingPageBreakdownData,
    },
  ],
];
