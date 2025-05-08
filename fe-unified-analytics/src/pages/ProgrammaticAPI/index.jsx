import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  ProgrammaticAPIContainer,
  SkeletonContainer,
  Row,
  LoadingContainer,
} from "./styles";

import Modal from "../../components/common/Modal";
import ReportDownloadForm from "../../pages/Reports/ReportDownloadForm";
import { alert } from "../../components/common/Toast";
import WidgetLoader from "../../components/common/WidgetLoader";

import { DOWNLOAD_FORMAT_OPTIONS } from "../../components/common/DetailedInsightsAPI/helpers";
import { OVERVIEW_DATA, OVERVIEW_CONFIG } from "../../configs/Programmatic/API/Overview"
import { SPEND_ANALYSIS_DATA, SPEND_ANALYSIS_CONFIG } from "../../configs/Programmatic/API/SpendAnalysis"
import { HIRING_FUNNEL_DATA, HIRING_FUNNEL_CONFIG } from "../../configs/Programmatic/API/HiringFunnel"
import { COMPARE_DATA, COMPARE_CONFIG } from "../../configs/Programmatic/API/Compare"
import { TIME_DISTRIBUTION_DATA, TIME_DISTRIBUTION_CONFIG } from "../../configs/Programmatic/API/TimeDistribution"
import { GEOGRAPHIC_DISTRIBUTION_DATA, GEOGRAPHIC_DISTRIBUTION_CONFIG } from "../../configs/Programmatic/API/GeographicDistribution"
import { SOURCE_WISE_DATA, SOURCE_WISE_CONFIG } from "../../configs/Programmatic/API/SourceWise"
import { PUBLISHER_DATA, PUBLISHER_CONFIG } from "../../configs/Programmatic/API/Publisher"
import { PERIOD_OVER_PERIOD_DATA, PERIOD_OVER_PERIOD_CONFIG } from "../../configs/Programmatic/API/PeriodOverPeriod"
import { JOB_QUALITY_DATA, JOB_QUALITY_CONFIG } from "../../configs/Programmatic/API/JobQuality"
import { JOB_COMPENSATION_DATA, JOB_COMPENSATION_CONFIG } from "../../configs/Programmatic/API/JobCompensation"
import { PERFORMANCE_METRICS_DATA, PERFORMANCE_METRICS_CONFIG } from "../../configs/Programmatic/API/PerformanceMetrics"


import OverviewWidget from "../../widgets/Programmatic/OverviewWidget"
import SpendAnalysisWidget from "../../widgets/Programmatic/SpendPredictionWidget"
import FunnelWidget from "../../widgets/Programmatic/HiringFunnelWidget"
import CompareWidget from "../../widgets/Programmatic/CompareWidget"
import TimeDistributionWidget from "../../widgets/Programmatic/TimeDistributionWidget"
import GeographicDistributionWidget from "../../widgets/Programmatic/GeographicDistributionWidget"
import SourceWiseWidget from "../../widgets/Programmatic/SourceWiseWidget"
import PublisherAnalysisWidget from "../../widgets/Programmatic/PublisherAnalysisWidget"
import PeriodOverPeriodWidget from "../../widgets/Programmatic/PeriodOverPeriodWidget"
import JobQualityWidget from "../../widgets/Programmatic/JobQualityWidget"
import CompensationWidget from "../../widgets/Programmatic/JobCompensationWidget"
import PerformanceMetricsWidget from "../../widgets/Programmatic/PerformanceMetricsWidget"

import { useFetchProgrammaticWidgetsData } from "../../api/programmatic";
import { buildPayload, getWidgetConfigMap, WIDGETS, WIDGETS_CONFIG_MAP } from "./helpers";
import { DASHBOARD_MAP } from "../../constants/AppConstants";
import { JOB_COMPENSATION_ROUTE, JOB_QUALITY_ROUTE } from "../../constants/AppRoutes";
import { useGlobalDataStore } from "../../stores/global";

const ProgrammaticAPI = ({
  filters,
  advancedFilterOptions,
  setViewMoreDb,
  onFiltersChange
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const { apiDashboards } = useGlobalDataStore(useShallow((state) => ({
    apiDashboards: state.apiDashboards
  })))

  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDownloading, toggleDownloading] = useState(false);

  const widgets = useMemo(() => {
    const widgetList = apiDashboards?.programmatic?.main || []
    const widgetMap = getWidgetConfigMap(widgetList)
    return widgetMap
  }, [apiDashboards])
  console.log({ widgets })

  // const overviewConfig = useMemo(() => JSON.parse(apiDashboards?.programmatic?.main?.find((item) => item.widgetId === WIDGETS.OVERVIEW)?.widgetConfig), [apiDashboards])

  const
    // [
    // { data: { data: overviewResponse = OVERVIEW_DATA } = {}, isLoading: isOverviewLoading } = {},
    // { data: { data: spendAnalysisResponse = SPEND_ANALYSIS_DATA } = {}, isLoading: isSpendAnalysisLoading } = {},
    // { data: { data: hiringFunnelResponse = HIRING_FUNNEL_DATA } = {}, isLoading: isFunnelLoading } = {},
    // { data: { data: compareResponse = COMPARE_DATA } = {}, isLoading: isCompareLoading } = {},
    // { data: { data: timeDistributionResponse = TIME_DISTRIBUTION_DATA } = {}, isLoading: isTimeLoading } = {},
    // { data: { data: geographicDistributionResponse = GEOGRAPHIC_DISTRIBUTION_DATA } = {}, isLoading: isGeographicLoading } = {},
    // { data: { data: sourceWiseResponse = SOURCE_WISE_DATA } = {}, isLoading: isSourceWiseLoading } = {},
    // { data: { data: publisherResponse = PUBLISHER_DATA } = {}, isLoading: isPublisherLoading } = {},
    // { data: { data: periodOverPeriodResponse = PERIOD_OVER_PERIOD_DATA } = {}, isLoading: isPeriodLoading } = {},
    // { data: { data: jobQualityResponse = JOB_QUALITY_DATA } = {}, isLoading: isJobQualityLoading } = {},
    // { data: { data: jobCompensationResponse = JOB_COMPENSATION_DATA } = {}, isLoading: isCompensationLoading } = {},
    // { data: { data: performanceMetricsResponse = PERFORMANCE_METRICS_DATA } = {}, isLoading: isPerformanceLoading } = {},
    // ] 
    apiResponse = useFetchProgrammaticWidgetsData(buildPayload({ filters, advancedFilterOptions, widgets: widgets?.flatMap(row => row) }));
  console.log({ apiResponse })

  // const overviewData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.OVERVIEW]?.processWidgetData(overviewResponse), [overviewResponse])
  // const spendAnalysisData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.SPEND_ANALYSIS]?.processWidgetData(spendAnalysisResponse), [spendAnalysisResponse])
  // const hiringFunnelData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.HIRING_FUNNEL]?.processWidgetData(hiringFunnelResponse), [hiringFunnelResponse])
  // const compareData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.COMPARE]?.processWidgetData(compareResponse), [compareResponse])
  // const timeDistributionData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.TIME]?.processWidgetData(timeDistributionResponse), [timeDistributionResponse])
  // const geographicDistributionData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.GEOGRAPHIC]?.processWidgetData(geographicDistributionResponse), [geographicDistributionResponse])
  // const sourceWiseData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.SOURCE_WISE]?.processWidgetData(sourceWiseResponse), [sourceWiseResponse])
  // const publisherData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.PUBLISHER]?.processWidgetData(publisherResponse), [publisherResponse])
  // const periodOverPeriodData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.PERIOD_OVER_PERIOD]?.processWidgetData(periodOverPeriodResponse), [periodOverPeriodResponse])
  // const jobQualityData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.JOB_QUALITY]?.processWidgetData(jobQualityResponse), [jobQualityResponse])
  // const jobCompensationData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.JOB_COMPENSATION]?.processWidgetData(jobCompensationResponse), [jobCompensationResponse])
  // const performanceMetricsData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.PERFORMANCE_METRICS]?.processWidgetData(performanceMetricsResponse), [performanceMetricsResponse])

  const handleOnDownload = (id) => {
    toggleDownloadPopup(true)
    setWidgetToDownload(id)
  }

  const handleFilterChange = (filters) => {
    if (Array.isArray(filters)) {
      const final = filters.reduce((acc, { field, value }) => ({ ...acc, [field]: value }), {})
      onFiltersChange(final)
    } else {
      onFiltersChange({
        [filters.field]: filters.value
      })
    }
  }

  const handleDownloadSubmit = async (opt) => {
    console.log({ opt })
    // if (!!widgetPayload) {
    //   toggleDownloading(true)
    //   try {
    //     const params = {
    //       apply_formatting: true,
    //       apply_vis: true
    //     }
    //     const response = await getReportsDownloadUsingRunInlineQuery(
    //       getDownloadPayload(widgetPayload, CONFIG_MAP[dbDetails?.dashboardKey], downloadWidgetType),
    //       format,
    //       params
    //     );
    //     downloadCSV(response, dbDetails?.title, format);
    //     toggleDownloading(false)
    //     toggleDownloadPopup(false)
    //   } catch (error) {
    //     console.log("Error during widget download", error)
    //     alert("Error in downloading report. Please try again later.", "error")
    //     toggleDownloading(false)
    //   }
    // }
  }

  const Load = (flex = "1") => (
    <LoadingContainer style={{ flex }}>
      <WidgetLoader />
    </LoadingContainer>
  )
  console.log({ apiDashboards })

  if (!apiDashboards?.programmatic?.main?.length) return null

  return (
    <ProgrammaticAPIContainer>
      {
        !!widgets?.length && widgets.map(row => (
          <Row>
            {
              row.map(widget => (
                Load(widget.widgetPosition.width)
              ))
            }
          </Row>
        ))
      }




      {/* <Row>
        {
          isOverviewLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <OverviewWidget
                data={overviewData}
                config={{
                  "showTitle": true,
                  "title": "Overview",
                  "metrics": [
                    {
                      "title": "Spend",
                      "metricKey": "Spend",
                      "diffKey": "Spend Diff"
                    },
                    {
                      "title": "CPC",
                      "metricKey": "CPC",
                      "diffKey": "CPC Diff"
                    },
                    {
                      "title": "CPA",
                      "metricKey": "CPA",
                      "diffKey": "CPA Diff"
                    },
                    {
                      "title": "CPH",
                      "metricKey": "CPH",
                      "diffKey": "CPH Diff"
                    }
                  ]
                }}
                onDownload={() => handleOnDownload(WIDGETS.OVERVIEW)}
              />
            </SkeletonContainer>
          )
        }
        {
          isSpendAnalysisLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <SpendAnalysisWidget
                data={spendAnalysisData}
                config={{
                  "showTitle": true,
                  "title": "Spend analysis",
                  "dateKey": "Date",
                  "budgetKey": "Budget",
                  "identifierKey": "Ispredicted",
                  "metricKey": "Totalspend",
                  "shouldDisplayBudget": true
                }}
                onDownload={() => handleOnDownload(WIDGETS.SPEND_ANALYSIS)}
              />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isFunnelLoading ? Load(2) : (
            <SkeletonContainer style={{ flex: "2" }}>
              <FunnelWidget
                data={hiringFunnelData}
                config={{
                  "showTitle": true,
                  "showLogScale": false,
                  "title": "Hiring funnel",
                  "viewMore": true,
                  "dataConfig": {
                    "titleKey": "Metric",
                    "statKey": "Values",
                    "conversionKey": "Conversion from previous state",
                    "dropKey": "Drop from previous state"
                  },
                  "viewMoreDisabled": false
                }}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.hiringFunnel })
                }}
                onDownload={() => handleOnDownload(WIDGETS.HIRE_FUNNEL)}
              />
            </SkeletonContainer>
          )
        }
        {
          isCompareLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <CompareWidget
                data={compareData}
                config={{
                  "options": [
                    {
                      "keys": [
                        "Spend",
                        "Sponsored Jobs Count"
                      ],
                      "display": "Spend vs Sponsored Job count"
                    },
                    {
                      "keys": [
                        "Applies",
                        "Sponsored Jobs Count"
                      ],
                      "display": "Applies vs Sponsored Job count"
                    },
                    {
                      "keys": [
                        "Clicks",
                        "Sponsored Jobs Count"
                      ],
                      "display": "Clicks vs Sponsored Job count"
                    },
                    {
                      "keys": [
                        "Spend",
                        "CTA (%)"
                      ],
                      "display": "Spend vs CTA"
                    },
                    {
                      "keys": [
                        "Applies",
                        "CTA (%)"
                      ],
                      "display": "Applies vs CTA"
                    },
                    {
                      "keys": [
                        "Sponsored Jobs Count",
                        "Total Jobs Count"
                      ],
                      "display": "Sponsored Job count vs Total Job count"
                    },
                    {
                      "keys": [
                        "CPA",
                        "Target CPA"
                      ],
                      "display": "CPA vs Target CPA"
                    }
                  ],
                  "filterTargets": [
                    {
                      "name": "timeFilter",
                      "target": "compare_widget.date_period",
                      "value": "value"
                    },
                    {
                      "name": "weekStartDay",
                      "target": "compare_widget.week_start_day_param",
                      "value": "value"
                    }
                  ],
                  "showTitle": true,
                  "title": "Compare",
                  "optionSelection": true,
                  "plotRatio": true,
                  "legends": false,
                  "viewMore": true,
                  "viewMoreDbKey": "comparisonAnalysis",
                  "xAxisKey": "Date",
                  "xAxisKeyType": "date",
                  "multiColor": false,
                  "timeFilter": true,
                  "timeFilterUpdateKey": "compare_widget.date_period"
                }}
                triggerFilters={{
                  timeFilter: "Daily"
                }}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.compareWidget })
                }}
                onTriggerLocalFilter={handleFilterChange}
                onDownload={() => handleOnDownload(WIDGETS.COMPARE)}
              />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isTimeLoading ? Load(2) : (
            <SkeletonContainer style={{ flex: "2" }}>
              <TimeDistributionWidget
                data={timeDistributionData}
                config={{
                  "showTitle": true,
                  "title": "Time distribution on",
                  "optionSelection": true,
                  "viewMore": true,
                  "options": [
                    {
                      "key": "Spend",
                      "display": "Spend"
                    },
                    {
                      "key": "Clicks",
                      "display": "Clicks"
                    },
                    {
                      "key": "Applies",
                      "display": "Applies"
                    }
                  ],
                  "timeSlotKey": "Time Split"
                }}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.timeDistribution })
                }}
                onDownload={() => handleOnDownload(WIDGETS.TIME)}
              />
            </SkeletonContainer>
          )
        }
        {
          isGeographicLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <GeographicDistributionWidget
                data={geographicDistributionData}
                config={{
                  "showTitle": true,
                  "showLegends": false,
                  "title": "Geographic distribution on",
                  "optionSelection": true,
                  "countrySelection": true,
                  "countryKey": "Joveo Country",
                  "stateKey": "Joveo State",
                  "hcKey": "Hc Key",
                  "viewMore": true,
                  "options": [
                    {
                      "key": "Spend",
                      "display": "Spend"
                    },
                    {
                      "key": "Clicks",
                      "display": "Clicks"
                    },
                    {
                      "key": "Applies",
                      "display": "Applies"
                    },
                    {
                      "key": "Hires",
                      "display": "Hires"
                    }
                  ]
                }}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.geographicDistribution })
                }}
                onDownload={() => handleOnDownload(WIDGETS.GEOGRAPHIC)}
              />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isSourceWiseLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <SourceWiseWidget
                data={sourceWiseData}
                config={{
                  "showTitle": true,
                  "title": "Source-wise distribution on cumulative",
                  "optionSelection": true,
                  "viewMore": true,
                  "dateKey": "Date",
                  "timeFilter": true,
                  "timeFilterUpdateKey": "sourceWiseTimeFilter",
                  "options": [
                    {
                      "key": "Cumulative Clicks",
                      "display": "Clicks"
                    },
                    {
                      "key": "Cumulative Apply Starts",
                      "display": "Apply Starts"
                    },
                    {
                      "key": "Cumulative Applies",
                      "display": "Applies"
                    },
                    {
                      "key": "Cumulative Hires",
                      "display": "Hires"
                    }
                  ],
                }}
                triggerFilters={{
                  timeFilter: "Daily"
                }}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.sourceWise })
                }}
                onTriggerLocalFilter={handleFilterChange}
                onDownload={() => handleOnDownload(WIDGETS.SOURCE_WISE)}
              />
            </SkeletonContainer>
          )
        }
        {
          isPublisherLoading ? Load(2) : (
            <SkeletonContainer style={{ flex: "2" }}>
              <PublisherAnalysisWidget
                data={PUBLISHER_DATA}
                config={{
                  "showTitle": true,
                  "title": "Publisher comparison on",
                  "viewMore": true,
                  "viewMoreDbKey": "publisherAnalysis",
                  "optionSelection": true,
                  "publisherKey": "Publisher",
                  "options": [
                    {
                      "keys": [
                        "Spend",
                        "CTA (%)"
                      ],
                      "label": "Spend and CTA",
                      "display": [
                        "Spend",
                        "CTA"
                      ]
                    },
                    {
                      "keys": [
                        "Applies",
                        "CTA (%)"
                      ],
                      "label": "Applies and CTA",
                      "display": [
                        "Applies",
                        "CTA"
                      ]
                    },
                    {
                      "keys": [
                        "Spend",
                        "CPA"
                      ],
                      "label": "Spend and CPA",
                      "display": [
                        "Spend",
                        "CPA"
                      ]
                    },
                    {
                      "keys": [
                        "Applies",
                        "CPA"
                      ],
                      "label": "Applies and CPA",
                      "display": [
                        "Applies",
                        "CPA"
                      ]
                    },
                    {
                      "keys": [
                        "Clicks",
                        "CPA"
                      ],
                      "label": "Clicks and CPA",
                      "display": [
                        "Clicks",
                        "CPA"
                      ]
                    },
                    {
                      "keys": [
                        "Spend",
                        "CPC"
                      ],
                      "label": "Spend and CPC",
                      "display": [
                        "Spend",
                        "CPC"
                      ]
                    },
                    {
                      "keys": [
                        "Clicks",
                        "CPC"
                      ],
                      "label": "Clicks and CPC",
                      "display": [
                        "Clicks",
                        "CPC"
                      ]
                    },
                    {
                      "keys": [
                        "CPA",
                        "Target CPA"
                      ],
                      "label": "CPA and Target CPA",
                      "display": [
                        "CPA",
                        "Target CPA"
                      ]
                    }
                  ]
                }}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.publisherAnalysis })
                }}
                onDownload={() => handleOnDownload(WIDGETS.PUBLISHER)}
              />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isPeriodLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <PeriodOverPeriodWidget
                data={PERIOD_OVER_PERIOD_DATA}
                config={{
                  "periodSelection": true,
                  "showTitle": true,
                  "title": "Period over period comparison on",
                  "optionSelection": true,
                  "dateKey": "Date",
                  "periodKey": "Prev Current",
                  "modifiedDateKey": "Modified Date",
                  "periodUpdateFilter": "period_over_period.period_selection",
                  "timeFilter": true,
                  "timeFilterTargetKey": "period_over_period.period_over_period_date_period",
                  "timeFilterUpdateKey": "period_over_period.period_over_period_date_period",
                  "timeFilterValueKey": "value",
                  "periodCacheTableKey": "period_over_period.period_over_period_old_new_data",
                  "options": {
                    "metrics": [
                      {
                        "key": "Spend",
                        "display": "Spend"
                      },
                      {
                        "key": "Clicks",
                        "display": "Clicks"
                      },
                      {
                        "key": "Applies",
                        "display": "Applies"
                      },
                      {
                        "key": "Hires",
                        "display": "Hires"
                      },
                      {
                        "key": "CTA (%)",
                        "display": "CTA"
                      },
                      {
                        "key": "CPC",
                        "display": "CPC"
                      },
                      {
                        "key": "CPA",
                        "display": "CPA"
                      }
                    ],
                    "period": [
                      {
                        "display": "Preceding period (Match day of week)",
                        "value": "ppmdw"
                      },
                      {
                        "display": "Same period last year (Match day of week)",
                        "value": "spmdw"
                      },
                      {
                        "display": "Preceding period",
                        "value": "pp"
                      },
                      {
                        "display": "Same period last year",
                        "value": "sp"
                      }
                    ]
                  },
                  "filterTargets": [
                    {
                      "name": "date",
                      "target": "period_over_period.period_over_period_filter",
                      "value": "value"
                    },
                    {
                      "name": "period",
                      "target": "period_over_period.period_selection",
                      "value": "value"
                    },
                    {
                      "name": "weekStartDay",
                      "target": "period_over_period.week_start_day_param",
                      "value": "value"
                    }
                  ]
                }}
                filters={{
                  "date": "2025-04-01 00:00:00 to 2025-04-30 23:59:59",
                  "period": "pp",
                  "weekStartDay": "1"
                }}
                triggerFilters={{
                  "timeFilter": "Daily"
                }}
                onTriggerLocalFilter={handleFilterChange}
                onDownload={() => handleOnDownload(WIDGETS.PERIOD_OVER_PERIOD)}
              />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isJobQualityLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <JobQualityWidget
                data={jobQualityData}
                config={{
                  "showTitle": true,
                  "showSubtitle": false,
                  "title": "Quality of jobs",
                  "viewMore": true,
                  "viewMoreDbKey": "jobQuality",
                  "jobCountKey": "Total Jobs",
                  "originalScoreKey": "Original Job Overall Score",
                  "optimisedScoreKey": "Optimized Job Overall Score",
                  "viewMoreDisabled": true
                }}
                onViewMore={() => {
                  const params = Object.fromEntries([...searchParams]);
                  const urlSearchParams = "?" + new URLSearchParams(params).toString();
                  navigate({
                    pathname: JOB_QUALITY_ROUTE,
                    search: urlSearchParams,
                  });
                }}
                onDownload={() => handleOnDownload(WIDGETS.JOB_QUALITY)}
              />
            </SkeletonContainer>
          )
        }
        {
          isCompensationLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <CompensationWidget
                data={jobCompensationData}
                config={{
                  "showTitle": true,
                  "title": "Compensations",
                  "viewMore": true,
                  "viewMoreDbKey": "jobCompensation",
                  "viewMorePageTitle": "Job compensation",
                  "jobCountKey": "Total jobs",
                  "jobWithSalaryKey": "Salary",
                  "jobWithoutSalaryKey": "No salary data",
                  "payingInRangeOfMarketKey": "Normal range",
                  "payingLessThanMarketKey": "Paying less than market",
                  "payingMoreThanMarketKey": "Paying more than market"
                }}
                onViewMore={() => {
                  const params = Object.fromEntries([...searchParams]);
                  const urlSearchParams = "?" + new URLSearchParams(params).toString();
                  navigate({
                    pathname: JOB_COMPENSATION_ROUTE,
                    search: urlSearchParams,
                  });
                }}
                onDownload={() => handleOnDownload(WIDGETS.JOB_COMPENSATION)}
              />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isPerformanceLoading ? Load(1) : (
            <PerformanceMetricsWidget
              data={performanceMetricsData}
              config={{
                "title": "Performance breakdown",
                "showTitle": true,
                "view": "performance_metric",
                "levelSelection": true,
                "levelOptions": [
                  {
                    "key": "Clients",
                    "display": "Clients"
                  },
                  {
                    "key": "Campaigns",
                    "display": "Campaigns"
                  },
                  {
                    "key": "Jobgroups",
                    "display": "Jobgroups"
                  }
                ],
                "sortSelection": true,
                "sortOptions": [
                  {
                    "key": "All",
                    "display": "All"
                  },
                  {
                    "key": "Over pacing",
                    "display": "Over Pacing"
                  },
                  {
                    "key": "Under pacing",
                    "display": "Under Pacing"
                  },
                  {
                    "key": "Less clicks",
                    "display": "Less Clicks"
                  },
                  {
                    "key": "High CPC",
                    "display": "High CPC"
                  },
                  {
                    "key": "Less applies",
                    "display": "Less Applies"
                  },
                  {
                    "key": "High CPA",
                    "display": "High CPA"
                  },
                  {
                    "key": "Low CTA",
                    "display": "Low CTA"
                  }
                ],
                "filterTargets": [
                  {
                    "name": "sort",
                    "target": "performance_metric.sort_by",
                    "value": "value"
                  },
                  {
                    "name": "date",
                    "target": "performance_metric.date_filter",
                    "value": "value"
                  },
                  {
                    "name": "level",
                    "target": "performance_metric.performance_breakdown_entity_parameter",
                    "value": "value"
                  },
                  {
                    "name": "agencyId",
                    "target": "performance_metric.agency_id",
                    "value": "value"
                  },
                  {
                    "name": "clientId",
                    "target": "performance_metric.client_id",
                    "value": "value"
                  },
                  {
                    "name": "campaignId",
                    "target": "performance_metric.campaign_id",
                    "value": "value"
                  },
                  {
                    "name": "jobgroupId",
                    "target": "performance_metric.job_group_id",
                    "value": "value"
                  }
                ],
                "sortFilterKey": "performance_metric.sort_by",
                "levelFilterKey": "performance_metric.performance_breakdown_entity_parameter"
              }}
              filters={{
                "sort": "Less clicks",
                "date": "2025-04-01 00:00:00 to 2025-04-30 23:59:59",
                "level": "Clients",
                "agencyId": "ripplecad",
                "clientId": "",
                "campaignId": "",
                "jobgroupId": ""
              }}
              onDownload={() => handleOnDownload(WIDGETS.PERFORMANCE_METRICS)}
              onTriggerLocalFilter={handleFilterChange}
            />
          )
        }
      </Row> */}
      {
        isDownloadPopupOpen && (
          <Modal position="center" className="WidgetDownloadModal" onClose={toggleDownloadPopup}>
            <ReportDownloadForm
              options={DOWNLOAD_FORMAT_OPTIONS}
              showLoadingIcon
              isLoading={isDownloading}
              onSubmit={handleDownloadSubmit}
              onClose={() => {
                toggleDownloadPopup(false)
              }} />
          </Modal>
        )
      }
    </ProgrammaticAPIContainer>
  );
}

export default ProgrammaticAPI;
