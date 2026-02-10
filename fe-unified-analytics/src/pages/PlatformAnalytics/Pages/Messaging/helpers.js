import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";

import {
  MessagesSentData,
  CandidatesReachedData,
  RecruiterAdoptionData,
  BotResolutionData,
  HandoffResponseTimeData,
  HandoffResponseTimeConfig,
  OptimalSendTimeData,
  OptimalSendTimeConfig,
  InactiveRecruitersData,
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
  TemplatePerformanceConfig,
  responseTimeHeatmapData,
  responseTimeHeatmapConfig,
  optOutRateData,
  optOutRateConfig,
} from "../../Data/messaging";
import InsightMultipleColumnChart from "../../Widgets/Common/InsightMultipleColumnChart";
import InsightBarChartWidget from "../../Widgets/Common/InsightBarChart";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import StatCardWidget from "../../Widgets/Common/StatCard";
import StatWithList from "../../Widgets/Common/StatWithList";
import DonutChart from "../../Widgets/Common/DonutChart";
import TimeDistributionWidget from "../../Widgets/Common/TimeDistributionWidget";
import LineChartWidget from "../../Widgets/Common/LineChart";
import BarChart from "../../Widgets/Common/BarChart";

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

export const INSIGHT_WIDGETS = [
  [
    {
      widgetId: "handoff-response-time",
      widgetPosition: {
        //   width: "50em",
        height: 1,
      },
      Component: InsightMultipleColumnChart,
      data: HandoffResponseTimeData,
      config: HandoffResponseTimeConfig,
    },
    {
      widgetId: "optimal-send-time",
      widgetPosition: {
        width: "45rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: OptimalSendTimeData,
      config: OptimalSendTimeConfig,
    },
    {
      widgetId: "inactive-recruiters",
      widgetPosition: {
        width: "45rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: InactiveRecruitersData,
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
]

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
  ]
]

export const CHANNEL_AND_TEMPLATE_PERFORMANCE_WIDGETS = [
  [
    {
      widgetId: "channel-performance",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: InsightMultipleColumnChart,
      data: ChannelPerformanceData,
      config: ChannelPerformanceConfig,
    },
    {
      widgetId: "template-performance",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: BarChart,
      data: TemplatePerformanceData,
      config: TemplatePerformanceConfig,
    },
  ]
]

export const SEND_TIME_AND_OPT_OUT_WIDGETS = [
  [
    {
      widgetId: "response-time-heatmap",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: TimeDistributionWidget,
      data: responseTimeHeatmapData,
      config: responseTimeHeatmapConfig,
    },
    {
      widgetId: "opt-out-rate",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: LineChartWidget,
      data: optOutRateData,
      config: optOutRateConfig,
    },
  ]
]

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