import {
  filterConfig,
  filterData,
  filterWidgetSelections,
  hiringPipelineConfig,
  hiringPipelineData,
  historicHiringFunnelConfig,
  historicHiringFunnelData,
  summaryConfig,
  summaryData,
  applicantOverviewData,
  applicantOverviewConfig,
} from "./tempData";
import SummaryWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/SummaryWidget";
import HiringPipelineWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/HiringPipelineWidget";
import FilterWidget from "../../widgets/Programmatic/FilterWidget";
import HistoricHiringFunnelWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/HistoricHiringFunnelWidget";
import ApplicantOverviewWidget from "../../widgets/Programmatic/HiringFunnelWidget/DetailedInsight/ApplicantOverviewWidget";

export const HIRING_FUNNEL_DETAILED_INSIGHTS_WIDGETS = [
  [
    {
      widgetId: "campaign-summary",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: SummaryWidget,
      data: summaryData,
      config: summaryConfig,
    },
    {
      widgetId: "hiring-pipeline",
      widgetPosition: {
        width: 3,
        height: 1,
      },
      Component: HiringPipelineWidget,
      data: hiringPipelineData,
      config: hiringPipelineConfig,
    }
  ],
  [
    {
      widgetId: "filter-widget",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: FilterWidget,
      data: filterData,
      config: filterConfig,
      filters: filterWidgetSelections,
      dashboardId: "hiring-funnel-detailed-insights",
      onFilterChange: (filters) => {
        console.log({filters});
      },
    },
    {
      widgetId: "historic-hiring-funnel",
      widgetPosition: {
        width: 4,
        height: 1,
      },
      Component: HistoricHiringFunnelWidget,
      data: historicHiringFunnelData,
      config: historicHiringFunnelConfig,
    }
  ],
  [
    {
      widgetId: "applicant-overview",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: ApplicantOverviewWidget,
      data: applicantOverviewData,
      config: applicantOverviewConfig,
    }
  ]
];
