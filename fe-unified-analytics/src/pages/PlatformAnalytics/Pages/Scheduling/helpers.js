import HiringFunnelWidget from "../../Widgets/Common/HiringFunnel";

import {
  TotalScheduledData,
  SelfServiceData,
  ShowRateData,
  AvgTimeToBookData,
  ReminderImpactData,
  ReminderImpactConfig,
  AdoptionGapData,
  AdoptionGapConfig,
  SlotOptimisationData,
  SlotOptimisationConfig,
  HiringFunnelData,
  HiringFunnelConfig,
  BreadownByTableData,
  HoursSavedData,
  RescheduleRateData,
  NoShowRateData,
  CancelRateData,
  SchedulingOutcomesData,
  SchedulingOutcomesConfig,
  SlotPopularityData,
  SlotPopularityConfig,
  ReminderImpactChartData,
  ReminderImpactChartConfig,
  SelfScheduleVsManualData,
  SelfScheduleVsManualConfig,
  ShowRateTrendData,
  ShowRateTrendConfig,
} from "../../Data/scheduling";
import InsightMultipleColumnChart from "../../Widgets/Common/InsightMultipleColumnChart";
import InsightBarChartWidget from "../../Widgets/Common/InsightBarChart";
import SimpleTableWidget from "../../Widgets/Common/SimpleTableWidget";
import StatCardWidget from "../../Widgets/Common/StatCard";
import DonutChart from "../../Widgets/Common/DonutChart";
import TimeDistributionWidget from "../../Widgets/Common/TimeDistributionWidget";
import LineChartWidget from "../../Widgets/Common/LineChart";
import ColumnChart from "../../Widgets/Common/ColumnChart";

export const SUMMARY_WIDGET = [
  [
    {
      widgetId: "total-scheduled",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: TotalScheduledData,
    },
    {
      widgetId: "self-service",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: SelfServiceData,
    },
    {
      widgetId: "show-rate",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: ShowRateData,
    },
    {
      widgetId: "avg-time-to-book",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: AvgTimeToBookData,
    },
  ],
];

export const INSIGHT_WIDGETS = [
  [
    {
      widgetId: "reminder-impact",
      widgetPosition: {
        //   width: "50em",
        height: 1,
      },
      Component: InsightMultipleColumnChart,
      data: ReminderImpactData,
      config: ReminderImpactConfig,
    },
    {
      widgetId: "adoption-gap",
      widgetPosition: {
        width: "45rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: AdoptionGapData,
      config: AdoptionGapConfig,
    },
    {
      widgetId: "slot-optimisation",
      widgetPosition: {
        width: "45rem",
        height: 1,
      },
      Component: InsightBarChartWidget,
      data: SlotOptimisationData,
      config: SlotOptimisationConfig,
    },
  ],
];

export const SCHEDULING_FUNNEL_WIDGETS = [
  [
    {
      widgetId: "scheduling-funnel",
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

export const ADOPTION_AND_SHOW_RATE_WIDGETS = [
  [
    {
      widgetId: "self-schedule-vs-manual",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: LineChartWidget,
      data: SelfScheduleVsManualData,
      config: SelfScheduleVsManualConfig,
    },
    {
      widgetId: "show-rate-trend",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: LineChartWidget,
      data: ShowRateTrendData,
      config: ShowRateTrendConfig,
    },
  ],
]

export const OUTCOMES_SLOTS_WIDGETS = [
  [
    {
      widgetId: "scheduling-outcomes",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: DonutChart,
      data: SchedulingOutcomesData,
      config: SchedulingOutcomesConfig,
    },
    {
      widgetId: "slot-popularity",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: TimeDistributionWidget,
      data: SlotPopularityData,
      config: SlotPopularityConfig,
    },
    {
      widgetId: "reminder-impact",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: ColumnChart,
      data: ReminderImpactChartData,
      config: ReminderImpactChartConfig,
    },
  ],
]

export const EFFICIENCY_WIDGETS = [
  [
    {
      widgetId: "hours-saved",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: HoursSavedData,
    },
    {
      widgetId: "reschedule-rate",
      widgetPosition: {
        width: 2,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: RescheduleRateData,
    },
    {
      widgetId: "no-show-rate",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: NoShowRateData,
    },
    {
      widgetId: "cancel-rate",
      widgetPosition: {
        width: 3,
        height: 0.5,
      },
      Component: StatCardWidget,
      data: CancelRateData,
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