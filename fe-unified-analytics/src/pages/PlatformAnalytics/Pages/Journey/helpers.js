import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import StatCardWidget from "../../Widgets/Common/StatCard";
import {
  ActiveInJourneyData,
  FullJourneyHiresData,
  AvgTimeToHireData,
  AITimeSavedData,
  BiggestLeakConfig,
  FullAIValueConfig,
  SpeedAdvantageConfig,
  StageDropOffAnalysisData,
  StageDropOffAnalysisConfig,
  AIvsManualData,
  AIvsManualConfig,
  HiringFunnelConfig,
  HiringFunnelData,
  SourceToHireJourneyData,
  TimeInStageData,
  TimeInStageConfig,
  InterviewTimeSavedData,
  SchedulingTimeSavedData,
  BotConversationsData,
  TotalSavingsData,
  BreadownByTableData,
} from "../../Data/journey";
import ColumnChart from "../../Widgets/Common/ColumnChart";
import BarChart from "../../Widgets/Common/BarChart";
import InsightWidget from "../../Widgets/Common/Insight";

export const SUMMARY_WIDGET = [
  [
    {
      widgetId: "active-in-journey",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: ActiveInJourneyData,
    },
    {
      widgetId: "full-journey-hires",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: FullJourneyHiresData,
    },
    {
      widgetId: "avg-time-to-hire",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: AvgTimeToHireData,
    },
    {
      widgetId: "ai-time-saved",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: AITimeSavedData,
    },
  ],
];

export const TOTAL_AI_SAVINGS_WIDGET = [
  [
    {
      widgetId: "interview-time-saved",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: InterviewTimeSavedData,
    },
    {
      widgetId: "scheduling-time-saved",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: SchedulingTimeSavedData,
    },
    {
      widgetId: "bot-conversations",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: BotConversationsData,
    },
    {
      widgetId: "total-savings",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: TotalSavingsData,
    },
  ],
];

export const INSIGHT_WIDGETS = [
  [
    {
      widgetId: "biggest-leak",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: BiggestLeakConfig,
    },
    {
      widgetId: "full-ai-value",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: FullAIValueConfig,
    },
    {
      widgetId: "speed-advantage",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: SpeedAdvantageConfig,
    },
  ],
];

export const JOURNEY_FUNNEL_WIDGETS = [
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
];

export const DROP_OFF_WIDGETS = [
  [
    {
      widgetId: "stage-drop-off-analysis",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: ColumnChart,
      data: StageDropOffAnalysisData,
      config: StageDropOffAnalysisConfig,
    },
    {
      widgetId: "ai-vs-manual",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: BarChart,
      data: AIvsManualData,
      config: AIvsManualConfig,
    },
  ],
];

export const TIME_IN_STAGE_WIDGETS = [
  [
    {
      widgetId: "time-in-stage",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: ColumnChart,
      data: TimeInStageData,
      config: TimeInStageConfig,
    },
    {
      widgetId: "source-to-hire-journey",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: SimpleTableWidget,
      data: SourceToHireJourneyData,
      // config: AIvsManualConfig,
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
