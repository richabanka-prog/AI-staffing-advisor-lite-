import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";

import {
  TotalInterviewsData,
  JobsActiveData,
  PassRateData,
  AverageScoreData,
  CompetencyPredictorConfig,
  KBCoverageGapConfig,
  CertificationDropOffConfig,
  HiringFunnelData,
  HiringFunnelConfig,
  AvgCompetencyScoresData,
  AvgCompetencyScoresConfig,
  DropOffByQuestionData,
  DropOffByQuestionConfig,
  SourceQualityTableData,
  TimeSavedData,
  AIQualityCheckData,
  AverageDurationData,
  CompletionRateData,
  BreadownByTableData,
  PassRateByJobCategoryData,
  PassRateByJobCategoryConfig,
  KBCoverageData,
  KnowledgeBaseCoverageData,
  KnowledgeBaseCoverageConfig,
  PostInterviewSatisfactionData,
  PostInterviewSatisfactionConfig,
  InterviewModeData,
  InterviewModeConfig,
  DeviceSplitData,
  DeviceSplitConfig,
  PreferredInterviewTimeData,
  PreferredInterviewTimeConfig,
  AverageDurationVsExpectedData,
  IncompleteInterviewReasonsData,
  IncompleteInterviewReasonsConfig,
} from "../../Data/interview";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import StatCardWidget from "../../Widgets/Common/StatCard";
import StatWithList from "../../Widgets/Common/StatWithList";
import BarChart from "../../Widgets/Common/BarChart";
import ColumnChart from "../../Widgets/Common/ColumnChart";
import InsightWidget from "../../Widgets/Common/Insight";
import DonutWithLineChart from "../../Widgets/Common/DonutWithLineChart";
import RatingDistribution from "../../Widgets/Common/RatingDistribution";
import DonutChart from "../../Widgets/Common/DonutChart";

export const SUMMARY_WIDGET = [
  [
    {
      widgetId: "total-interviews",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: TotalInterviewsData,
    },
    {
      widgetId: "jobs-active",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: JobsActiveData,
    },
    {
      widgetId: "pass-rate",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: PassRateData,
    },
    {
      widgetId: "average-score",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: AverageScoreData,
    },
  ],
];

export const INSIGHT_WIDGETS = [
  [
    {
      widgetId: "competency-predictor",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: CompetencyPredictorConfig,
    },
    {
      widgetId: "kb-coverage-gap",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: KBCoverageGapConfig,
    },
    {
      widgetId: "certification-drop-off",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: InsightWidget,
      config: CertificationDropOffConfig,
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

export const DROP_OFF_WIDGETS = [
  [
    {
      widgetId: "avg-competency-scores",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: BarChart,
      data: AvgCompetencyScoresData,
      config: AvgCompetencyScoresConfig,
    },
    {
      widgetId: "drop-off-by-question",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: BarChart,
      data: DropOffByQuestionData,
      config: DropOffByQuestionConfig,
    },
  ],
];

export const CANDIDATE_EXPERIENCE_WIDGETS = [
  [
    {
      widgetId: "post-interview-satisfaction",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: RatingDistribution,
      data: PostInterviewSatisfactionData,
      config: PostInterviewSatisfactionConfig,
    },
    {
      widgetId: "pass-rate-by-job",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: ColumnChart,
      data: PassRateByJobCategoryData,
      config: PassRateByJobCategoryConfig,
    },
  ],
];

export const SOURCE_QUALITY_MATRIX_WIDGETS = [
  [
    {
      widgetId: "source-quality-matrix",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SimpleTableWidget,
      data: SourceQualityTableData,
    },
  ],
]

export const PASS_RATE_BY_JOB_AND_KB_COVERAGE_WIDGETS = [
  [
    // {
    //   widgetId: "pass-rate-by-job",
    //   widgetPosition: {
    //     width: 2,
    //     height: 1,
    //   },
    //   Component: ColumnChart,
    //   data: PassRateByJobCategoryData,
    //   config: PassRateByJobCategoryConfig,
    // },
    {
      widgetId: "kb-coverage",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: StatWithList,
      data: KBCoverageData,
    },
  ],
];

export const USAGE_ANALYTICS_WIDGETS = [
  [
    {
      widgetId: "interview-mode",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: DonutChart,
      data: InterviewModeData,
      config: InterviewModeConfig,
    },
    {
      widgetId: "device-split",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: DonutChart,
      data: DeviceSplitData,
      config: DeviceSplitConfig,
    },
    {
      widgetId: "preferred-interview-time",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: ColumnChart,
      data: PreferredInterviewTimeData,
      config: PreferredInterviewTimeConfig,
    },
  ],
  [
    {
      widgetId: "kb-coverage",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: StatWithList,
      data: KBCoverageData,
    },
    {
      widgetId: "avg-duration-vs-expected",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: StatWithList,
      data: AverageDurationVsExpectedData,
    },
    {
      widgetId: "incomplete-interview-reasons",
      widgetPosition: {
        width: 2,
        height: 1,
      },
      Component: BarChart,
      data: IncompleteInterviewReasonsData,
      config: IncompleteInterviewReasonsConfig,
    },
  ],
];

export const EFFICIENCY_WIDGETS = [
  [
    {
      widgetId: "time-saved",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: TimeSavedData,
    },
    {
      widgetId: "ai-quality-check",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: AIQualityCheckData,
    },
    {
      widgetId: "average-duration",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: AverageDurationData,
    },
    {
      widgetId: "completion-rate",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: CompletionRateData,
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