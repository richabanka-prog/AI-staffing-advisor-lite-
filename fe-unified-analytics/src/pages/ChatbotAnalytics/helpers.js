import LineChartWidget from "../../widgets/common/LineChartWidget";
import LineChartWithListWidget from "../../widgets/common/LineChartWithListWidget";
import OverviewWidget from "../../widgets/common/OverviewWidget";
import StatListWithIconWidget from "../../widgets/common/StatListWithIconWidget";
import { ChatbotPerformanceConfig, ChatbotPerformanceData } from "./apiBuilders/ChatbotPerformance";
import { ConversionConfig, ConversionData } from "./apiBuilders/Conversion";
import { EngagementConfig, EngagementData } from "./apiBuilders/Engagement";
import { OverviewConfig, OverviewData } from "./apiBuilders/Overview";
import { RecruiterTimeSavedConfig, RecruiterTimeSavedData } from "./apiBuilders/RecruiterTimeSaved";

export const CHATBOT_ANALYTICS_WIDGETS = [
   [
     {
       widgetId: "chatbot-analytics-overview",
       widgetPosition: {
         width: 1.5,
         height: 1,
       },
       Component: OverviewWidget,
       data: OverviewData,
       config: OverviewConfig,
     },
     {
      widgetId: "chatbot-analytics-conversion",
      widgetPosition: {
        width: 1.5,
        height: 1,
      },
      Component: LineChartWithListWidget,
      data: ConversionData,
      config: ConversionConfig,
     },
     {
      widgetId: "chatbot-analytics-chatbot-performance",
      widgetPosition: {
        width: 1.5,
        height: 1,
      },
      Component: StatListWithIconWidget,
      data: ChatbotPerformanceData,
      config: ChatbotPerformanceConfig,
     },
     {
      widgetId: "chatbot-analytics-recruiter-time-saved",
      widgetPosition: {
        width: 1.5,
        height: 1,
      },
      Component: LineChartWithListWidget,
      data: RecruiterTimeSavedData,
      config: RecruiterTimeSavedConfig,
     }
   ],
   [
      {
         widgetId: "chatbot-analytics-engagement",
         widgetPosition: {
           width: 1.5,
           height: 1,
         },
         Component: LineChartWidget,
         data: EngagementData,
         config: EngagementConfig,
      }
   ]
]