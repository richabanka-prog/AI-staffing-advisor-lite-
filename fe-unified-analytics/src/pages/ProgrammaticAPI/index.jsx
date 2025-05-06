import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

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
import { buildPayload, WIDGETS, WIDGETS_CONFIG_MAP } from "./helpers";
import { DASHBOARD_MAP } from "../../constants/AppConstants";
import { JOB_QUALITY_ROUTE } from "../../constants/AppRoutes";

const ProgrammaticAPI = ({
  filters,
  advancedFilterOptions,
  setViewMoreDb,
  onFiltersChange
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDownloading, toggleDownloading] = useState(false);

  const [
    { data: { data: overviewResponse = OVERVIEW_DATA, config: overviewConfig = OVERVIEW_CONFIG } = {}, isLoading: isOverviewLoading } = {},
    { data: { data: spendAnalysisResponse = SPEND_ANALYSIS_DATA, config: spendAnalysisConfig = SPEND_ANALYSIS_CONFIG } = {}, isLoading: isSpendAnalysisLoading } = {},
    { data: { data: hiringFunnelResponse = HIRING_FUNNEL_DATA, config: hiringFunnelConfig = HIRING_FUNNEL_CONFIG } = {}, isLoading: isFunnelLoading } = {},
    { data: { data: compareResponse = COMPARE_DATA, config: compareConfig = COMPARE_CONFIG } = {}, isLoading: isCompareLoading } = {},
    { data: { data: timeDistributionResponse = TIME_DISTRIBUTION_DATA, config: timeDistributionConfig = TIME_DISTRIBUTION_CONFIG } = {}, isLoading: isTimeLoading } = {},
    { data: { data: geographicDistributionResponse = GEOGRAPHIC_DISTRIBUTION_DATA, config: geographicDistributionConfig = GEOGRAPHIC_DISTRIBUTION_CONFIG } = {}, isLoading: isGeographicLoading } = {},
    { data: { data: sourceWiseResponse = SOURCE_WISE_DATA, config: sourceWiseConfig = SOURCE_WISE_CONFIG } = {}, isLoading: isSourceWiseLoading } = {},
    { data: { data: publisherResponse = PUBLISHER_DATA, config: publisherConfig = PUBLISHER_CONFIG } = {}, isLoading: isPublisherLoading } = {},
    { data: { data: periodOverPeriodResponse = PERIOD_OVER_PERIOD_DATA, config: periodOverPeriodConfig = PERIOD_OVER_PERIOD_CONFIG } = {}, isLoading: isPeriodLoading } = {},
    { data: { data: jobQualityResponse = JOB_QUALITY_DATA, config: jobQualityConfig = JOB_QUALITY_CONFIG } = {}, isLoading: isJobQualityLoading } = {},
    { data: { data: jobCompensationResponse = JOB_COMPENSATION_DATA, config: jobCompensationConfig = JOB_COMPENSATION_CONFIG } = {}, isLoading: isCompensationLoading } = {},
    { data: { data: performanceMetricsResponse = PERFORMANCE_METRICS_DATA, config: performanceMetricsConfig = PERFORMANCE_METRICS_CONFIG } = {}, isLoading: isPerformanceLoading } = {},
  ] = useFetchProgrammaticWidgetsData(buildPayload({ filters, advancedFilterOptions }));

  const overviewData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.OVERVIEW]?.processWidgetData(overviewResponse, overviewConfig), [overviewResponse, overviewConfig])
  const spendAnalysisData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.SPEND_ANALYSIS]?.processWidgetData(spendAnalysisResponse, spendAnalysisConfig), [spendAnalysisResponse, spendAnalysisConfig])
  const hiringFunnelData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.HIRING_FUNNEL]?.processWidgetData(hiringFunnelResponse, hiringFunnelConfig), [hiringFunnelResponse, hiringFunnelConfig])
  const compareData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.COMPARE]?.processWidgetData(compareResponse, compareConfig), [compareResponse, compareConfig])
  const timeDistributionData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.TIME]?.processWidgetData(timeDistributionResponse, timeDistributionConfig), [timeDistributionResponse, timeDistributionConfig])
  const geographicDistributionData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.GEOGRAPHIC]?.processWidgetData(geographicDistributionResponse, geographicDistributionConfig), [geographicDistributionResponse, geographicDistributionConfig])
  const sourceWiseData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.SOURCE_WISE]?.processWidgetData(sourceWiseResponse, sourceWiseConfig), [sourceWiseResponse, sourceWiseConfig])
  const publisherData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.PUBLISHER]?.processWidgetData(publisherResponse, publisherConfig), [publisherResponse, publisherConfig])
  const periodOverPeriodData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.PERIOD_OVER_PERIOD]?.processWidgetData(periodOverPeriodResponse, periodOverPeriodConfig), [periodOverPeriodResponse, periodOverPeriodConfig])
  const jobQualityData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.JOB_QUALITY]?.processWidgetData(jobQualityResponse, jobQualityConfig), [jobQualityResponse, jobQualityConfig])
  const jobCompensationData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.JOB_COMPENSATION]?.processWidgetData(jobCompensationResponse, jobCompensationConfig), [jobCompensationResponse, jobCompensationConfig])
  const performanceMetricsData = useMemo(() => WIDGETS_CONFIG_MAP[WIDGETS.PERFORMANCE_METRICS]?.processWidgetData(performanceMetricsResponse, performanceMetricsConfig), [performanceMetricsResponse, performanceMetricsConfig])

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

  return (
    <ProgrammaticAPIContainer>
      <Row>
        {
          isOverviewLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <OverviewWidget
                data={overviewData}
                config={overviewConfig}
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
                config={spendAnalysisConfig}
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
                config={hiringFunnelConfig}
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
                config={compareConfig}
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
                config={timeDistributionConfig}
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
                config={geographicDistributionConfig}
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
                config={sourceWiseConfig}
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
                data={publisherData}
                config={publisherConfig}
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
                data={periodOverPeriodData}
                config={periodOverPeriodConfig}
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
                config={jobQualityConfig}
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
                config={jobCompensationConfig}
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
              config={performanceMetricsConfig}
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
      </Row>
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
