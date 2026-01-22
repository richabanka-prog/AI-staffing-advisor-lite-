import PieChartWithLegendsWidget from "../../widgets/common/PieChartWithLegendsWidget";
import StatListBreakupChartWidget from "../../widgets/common/StatListWithBreakupWidget";
import TableWidget from "../../widgets/common/TableWidget";
import CompareWidget from "../../widgets/SocialAnalytics/CompareWidget";
import { breakdownByConfig, jobQualityConfig, jobQualityData } from "./tempData";
import { breakdownByData } from "./tempData";
import { slotsAndPostingUtilizationConfig } from "./tempData";
import { slotsAndPostingUtilizationData } from "./tempData";
import { publisherPerformanceFilters } from "./tempData";
import {
   publisherPerformanceConfig,
   publisherPerformanceData
} from "./tempData";
 
 export const PUBLISHER_ANALYTICS_DETAILED_INSIGHTS_WIDGETS = [
   [
     {
       widgetId: "publisher-performance-by",
       widgetPosition: {
         width: 1,
         height: 1,
       },
       Component: CompareWidget,
       data: publisherPerformanceData,
       config: publisherPerformanceConfig,
       uiConfig: {
        width: 1000,
       },
       filters: publisherPerformanceFilters,
     }
   ],
   [
      {
         widgetId: "breakdown-by",
         widgetPosition: {
          width: 1,
          height: 1,
        },
        Component: PieChartWithLegendsWidget,
        data: breakdownByData,
        config: breakdownByConfig,
      },
      {
        widgetId: "slots-and-posting-utilization",
        widgetPosition: {
          width: 2,
          height: 1,
        },
        Component: StatListBreakupChartWidget,
        data: slotsAndPostingUtilizationData,
        config: slotsAndPostingUtilizationConfig,
      }
   ],
   [
    {
      widgetId: "job-quality",
      widgetPosition: {
        width: 1,
        height: 1,
      },
      Component: TableWidget,
      data: jobQualityData,
      config: jobQualityConfig,
    }
   ]
 ];