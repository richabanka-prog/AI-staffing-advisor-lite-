
import { EventBreakdownTableData, EventPerformanceMomentumInsightConfig, EventPerformanceMomentumInsightData, EventsDistributionConfig, EventsDistributionData, HiringFunnelConfig, HiringFunnelData, OverviewConfig, OverviewData, PerformanceOverviewConfig, PerformanceOverviewData, SourcePerformanceInsightConfig, SourcePerformanceInsightData, TampaEventROIInsightConfig, TampaEventROIInsightData, WorkfrontConfig, WorkfrontData } from "../../Data/eventsData";
import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";
import InsightAreaChartWidget from "../../Widgets/Common/InsightAreaChart";
import InsightBarChartWidget from "../../Widgets/Common/InsightBarChart";
import OverviewWidget from "../../Widgets/Common/Overview";
import PerformanceOverviewWidget from "../../Widgets/Common/PerformanceOverview";
import WorkfrontTicketsWidget from "../../Widgets/Common/WorkfrontTickets";
import EventsDistributionWidget from "../../Widgets/EventsWidgets/EventsDistribution";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";

export const EVENTS_WIDGETS = [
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
       widgetId: "events-distribution",
       widgetPosition: {
         width: 3,
         height: 1,
       },
       Component: EventsDistributionWidget,
       data: EventsDistributionData,
       config: EventsDistributionConfig,
     }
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

 export const EVENTS_INSIGHT_WIDGETS = [
   [
      {
        widgetId: "hiring-funnel",
        widgetPosition: {
          width: "40rem",
          height: 1,
        },
        Component: InsightBarChartWidget,
        data: SourcePerformanceInsightData,
        config: SourcePerformanceInsightConfig,
      },
      {
         widgetId: "hiring-funnel",
         widgetPosition: {
           width: "40rem",
           height: 1,
         },
         Component: InsightBarChartWidget,
         data: TampaEventROIInsightData,
         config: TampaEventROIInsightConfig,
       },
      {
         widgetId: "hiring-funnel",
         widgetPosition: {
           width: "40rem",
           height: 1,
         },
         Component: InsightAreaChartWidget,
         data: EventPerformanceMomentumInsightData,
         config: EventPerformanceMomentumInsightConfig,
       },
    ],
 ]

 export const EVENTS_TABLE_WIDGETS = [
   [
     {
       widgetId: "events-table",
       widgetPosition: {
         width: 3,
         height: 1,
       },
       Component: SimpleTableWidget,
       data: EventBreakdownTableData,
     },
   ],
 ];
 