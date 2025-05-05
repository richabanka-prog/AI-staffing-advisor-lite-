import { useState } from "react";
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
import { buildPayload, WIDGETS } from "./helpers";
import { DASHBOARD_MAP } from "../../constants/AppConstants";
import { JOB_QUALITY_ROUTE } from "../../constants/AppRoutes";

const ProgrammaticAPI = ({
  filters,
  advancedFilterOptions,
  setViewMoreDb
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();

  const [isDownloadPopupOpen, toggleDownloadPopup] = useState(false);
  const [widgetToDownload, setWidgetToDownload] = useState(null);
  const [isDownloading, toggleDownloading] = useState(false);

  const [
    { data: overviewData = OVERVIEW_DATA, isLoading: isOverviewLoading },
    { data: spendAnalysisData = SPEND_ANALYSIS_DATA, isLoading: isSpendAnalysisLoading },
    { data: funnelData = HIRING_FUNNEL_DATA, isLoading: isFunnelLoading },
    { data: compareData = COMPARE_DATA, isLoading: isCompareLoading },
    { data: timeData = TIME_DISTRIBUTION_DATA, isLoading: isTimeLoading },
    { data: geographicData = GEOGRAPHIC_DISTRIBUTION_DATA, isLoading: isGeographicLoading },
    { data: sourceWiseData = SOURCE_WISE_DATA, isLoading: isSourceWiseLoading },
    { data: publisherData = PUBLISHER_DATA, isLoading: isPublisherLoading },
    { data: periodData = PERIOD_OVER_PERIOD_DATA, isLoading: isPeriodLoading },
    { data: jobQualityData = JOB_QUALITY_DATA, isLoading: isJobQualityLoading },
    { data: compensationData = JOB_COMPENSATION_DATA, isLoading: isCompensationLoading },
    { data: performanceData = PERFORMANCE_METRICS_DATA, isLoading: isPerformanceLoading },
  ] = useFetchProgrammaticWidgetsData(buildPayload({ filters, advancedFilterOptions }));

  const handleOnDownload = (id) => {
    toggleDownloadPopup(true)
    setWidgetToDownload(id)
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

  console.log({ advancedFilterOptions })

  return (
    <ProgrammaticAPIContainer>
      <Row>
        {
          isOverviewLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <OverviewWidget
                data={OVERVIEW_DATA}
                config={OVERVIEW_CONFIG}
                onDownload={() => handleOnDownload(WIDGETS.OVERVIEW)}
              />
            </SkeletonContainer>
          )
        }
        {
          isCompareLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <SpendAnalysisWidget
                data={SPEND_ANALYSIS_DATA}
                config={SPEND_ANALYSIS_CONFIG}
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
                data={HIRING_FUNNEL_DATA}
                config={HIRING_FUNNEL_CONFIG}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.hiringFunnel })
                }}
                onDownload={() => handleOnDownload(WIDGETS.HIRE_FUNNEL)}
              />
            </SkeletonContainer>
          )
        }
        {
          isSpendAnalysisLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <CompareWidget
                data={COMPARE_DATA}
                config={COMPARE_CONFIG}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.compareWidget })
                }}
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
                data={TIME_DISTRIBUTION_DATA}
                config={TIME_DISTRIBUTION_CONFIG}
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
                data={GEOGRAPHIC_DISTRIBUTION_DATA}
                config={GEOGRAPHIC_DISTRIBUTION_CONFIG}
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
                data={SOURCE_WISE_DATA}
                config={SOURCE_WISE_CONFIG}
                onViewMore={() => {
                  setViewMoreDb({ ...DASHBOARD_MAP.sourceWise })
                }}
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
                config={PUBLISHER_CONFIG}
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
                config={PERIOD_OVER_PERIOD_CONFIG}
                filters={{
                  "date": "2025-04-01 00:00:00 to 2025-04-30 23:59:59",
                  "period": "pp",
                  "weekStartDay": "1"
                }}
                triggerFilters={{
                  "timeFilter": "Daily"
                }}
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
                data={JOB_QUALITY_DATA}
                config={JOB_QUALITY_CONFIG}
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
                data={JOB_COMPENSATION_DATA}
                config={JOB_COMPENSATION_CONFIG}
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
              data={PERFORMANCE_METRICS_DATA}
              config={PERFORMANCE_METRICS_CONFIG}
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
