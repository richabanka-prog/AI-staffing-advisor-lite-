import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";

import {
  MessagesSentData,
  CandidatesReachedData,
  RecruiterAdoptionData,
  BotResolutionData,
  HandoffResponseTimeConfig,
  OptimalSendTimeConfig,
  InactiveRecruitersConfig,
  HiringFunnelData,
  HiringFunnelConfig,
  BreadownByTableData,
  TopHandoffReasonsData,
  TopHandoffReasonsConfig,
  AverageResponseAfterHandoffData,
  ConversationHandlingData,
  ConversationHandlingConfig,
  ChannelPerformanceData,
  ChannelPerformanceConfig,
  TemplatePerformanceData,
  ResponseTimeHeatmapData,
  ResponseTimeHeatmapConfig,
  OptOutRateData,
  DeliveryRateData,
  ReadRateData,
  ResponseRateData,
  KnowledgeBaseCoverageData,
  KnowledgeBaseCoverageConfig,
} from "../../Data/messaging";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import StatCardWidget from "../../Widgets/Common/StatCard";
import StatWithList from "../../Widgets/Common/StatWithList";
import DonutChart from "../../Widgets/Common/DonutChart";
import TimeDistributionWidget from "../../Widgets/Common/TimeDistributionWidget";
import LineChartWidget from "../../Widgets/Common/LineChart";
import BarChart from "../../Widgets/Common/BarChart";
import InsightWidget from "../../Widgets/Common/Insight";
import DonutWithLineChart from "../../Widgets/Common/DonutWithLineChart";
import MultipleColumnChart from "../../Widgets/Common/MultipleColumnChart";

export const SUMMARY_WIDGET = [
  [
    {
      widgetId: "messages-sent",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: MessagesSentData,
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
      widgetId: "recruiter-adoption",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: RecruiterAdoptionData,
    },
    {
      widgetId: "bot-resolution",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: BotResolutionData,
    },
  ],
];

export const CHANNEL_METRICS_WIDGETS = [
  [
    {
      widgetId: "delivery-rate",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: StatCardWidget,
      data: DeliveryRateData,
    },
    {
      widgetId: "read-rate",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: StatCardWidget,
      data: ReadRateData,
    },
    {
      widgetId: "response-rate",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: StatCardWidget,
      data: ResponseRateData,
    },
    {
      widgetId: "opt-out-rate",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: StatCardWidget,
      data: OptOutRateData,
    },
  ],
];

export const INSIGHT_WIDGETS = [
  [
    {
      widgetId: "handoff-response-time",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: HandoffResponseTimeConfig,
    },
    {
      widgetId: "optimal-send-time",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: OptimalSendTimeConfig,
    },
    {
      widgetId: "inactive-recruiters",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: InactiveRecruitersConfig,
    },
  ],
];

export const MESSAGING_FUNNEL_WIDGETS = [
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

export const BOT_VS_RECRUITER_WIDGETS = [
  [
    {
      widgetId: "conversation-handling",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: DonutChart,
      data: ConversationHandlingData,
      config: ConversationHandlingConfig,
    },
    {
      widgetId: "top-handoff-reasons",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: BarChart,
      data: TopHandoffReasonsData,
      config: TopHandoffReasonsConfig,
    },
    {
      widgetId: "average-response-after-handoff",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: StatWithList,
      data: AverageResponseAfterHandoffData,
    },
  ],
];

export const CHANNEL_COMPARISON_WIDGETS = [
  [
    {
      widgetId: "channel-performance",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: MultipleColumnChart,
      data: ChannelPerformanceData,
      config: ChannelPerformanceConfig,
    },
  ],
];

export const TEMPLATE_PERFORMANCE_WIDGETS = [
  [
    {
      widgetId: "template-performance",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: SimpleTableWidget,
      data: TemplatePerformanceData,
    },
  ],
];

export const KNOWLEDGE_BASE_COVERAGE_WIDGETS = [
  [
    {
      widgetId: "knowledge-base-coverage",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: DonutWithLineChart,
      data: KnowledgeBaseCoverageData,
      config: KnowledgeBaseCoverageConfig,
    },
  ],
];

export const SEND_TIME_AND_OPT_OUT_WIDGETS = [
  [
    {
      widgetId: "response-time-heatmap",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: TimeDistributionWidget,
      data: ResponseTimeHeatmapData,
      config: ResponseTimeHeatmapConfig,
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
