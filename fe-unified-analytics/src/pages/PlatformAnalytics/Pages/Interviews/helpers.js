import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";

import {
  TotalInterviewsData,
  JobsActiveData,
  PassRateData,
  AverageScoreData,
  CompetencyPredictorData,
  CompetencyPredictorConfig,
  KBCoverageGapData,
  KBCoverageGapConfig,
  SourceQualityData,
  SourceQualityConfig,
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
} from "../../Data/interview";
import InsightMultipleColumnChart from "../../Widgets/Common/InsightMultipleColumnChart";
import InsightBarChartWidget from "../../Widgets/Common/InsightBarChart";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import StatCardWidget from "../../Widgets/Common/StatCard";
import StatWithList from "../../Widgets/Common/StatWithList";
import BarChart from "../../Widgets/Common/BarChart";
import ColumnChart from "../../Widgets/Common/ColumnChart";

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
        //   width: "50em",
        height: 1,
      },
      Component: InsightMultipleColumnChart,
      data: CompetencyPredictorData,
      config: CompetencyPredictorConfig,
    },
    {
      widgetId: "kb-coverage-gap",
      widgetPosition: {
        width: "45rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: KBCoverageGapData,
      config: KBCoverageGapConfig,
    },
    {
      widgetId: "source-quality",
      widgetPosition: {
        width: "45rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: SourceQualityData,
      config: SourceQualityConfig,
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