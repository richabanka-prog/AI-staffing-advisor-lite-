import EngagementComparisionWidget from "../../widgets/ChatbotAnalytics/EngagementComparisionWidget";
import ResponseConfidenceAnalysisWidget from "../../widgets/ChatbotAnalytics/ResponseConfidenceAnalysisWidget";
import HiringFunnelWidget from "../../widgets/Programmatic/HiringFunnelWidget";
import BarChartWidget from "../../widgets/common/BarChartWidget";
import LineChartWidget from "../../widgets/common/LineChartWidget";
import OverviewWidget from "../../widgets/common/OverviewWidget";
import StatListWithChartWidget from "../../widgets/common/StatListWithChartWidget";
import StatListWithIconWidget from "../../widgets/common/StatListWithIconWidget";
import { ChatBotActivitiesConfig, ChatBotActivitiesData } from "./apiBuilders/ChatBotActivities";
import { ConversionFunnelConfig, ConversionFunnelData } from "./apiBuilders/ConversionFunnel";
import { EngagementComparisionData, EngagementComparisonConfig } from "./apiBuilders/EngagementComparision";
import { OverviewConfig, OverviewData } from "./apiBuilders/Overview";
import { PerformanceConfig, PerformanceData } from "./apiBuilders/Performance";
import { PerformanceOverviewConfig, PerformanceOverviewData } from "./apiBuilders/PerformanceOverview";
import { ChatbotPerformanceConfig, ChatbotPerformanceData } from "./apiBuilders/Quality";
import { QualityLineChartConfig, QualityLineChartData } from "./apiBuilders/QualityLineChart";
import { ResponseConfidenceAnalysisConfig, ResponseConfidenceAnalysisData } from "./apiBuilders/ResponseConfidenceAnalysis";

export const CHATBOT_ANALYTICS_WIDGETS = [
   [
     {
       widgetId: "chatbot-analytics-overview",
       widgetPosition: {
         width: 1.5,
         height: 4.5,
       },
       Component: OverviewWidget,
       data: OverviewData,
       config: OverviewConfig,
     },
     {
      widgetId: "stats-with-chart",
      widgetPosition: {
        width: 1.5,
        height: 4.5,
      },
      Component: StatListWithChartWidget,
      data: PerformanceOverviewData,
      config: PerformanceOverviewConfig,
     },
     {
      widgetId: "chatbot-analytics-chatbot-performance",
      widgetPosition: {
        width: 1.5,
        height: 4.5,
      },
      Component: StatListWithIconWidget,
      data: ChatbotPerformanceData,
      config: ChatbotPerformanceConfig,
     }
   ],
   [
    {
      widgetId: "engagement-comparision",
      widgetPosition: {
        width: 1.5,
        height: 4.5,
      },
      Component: EngagementComparisionWidget,
      data: EngagementComparisionData,
      config: EngagementComparisonConfig,
    }
   ],
   [
    {
      widgetId: "performance",
      widgetPosition: {
        width: 1.5,
        height: 4.5,
      },
      Component: LineChartWidget,
      data: PerformanceData,
      config: PerformanceConfig,
    },
    {
      widgetId: "chatbot-activities",
      widgetPosition: {
        width: 1.5,
        height: 4.5,
      },
      Component: BarChartWidget,
      data: ChatBotActivitiesData,
      config: ChatBotActivitiesConfig,
    }
   ],
   [
    {
      widgetId: "quality-line-chart",
      widgetPosition: {
        width: 1.5,
        height: 4.5,
      },
      Component: LineChartWidget,
      data: QualityLineChartData,
      config: QualityLineChartConfig,
    },
    {
      widgetId: "response-confidence-analysis",
      widgetPosition: {
        width: 1.5,
        height: 4.5,
      },
      Component: ResponseConfidenceAnalysisWidget,
      data: ResponseConfidenceAnalysisData,
      config: ResponseConfidenceAnalysisConfig,
    }
   ],
]