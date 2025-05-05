
import {
  ProgrammaticAPIContainer,
  SkeletonContainer,
  Row,
  LoadingContainer,
} from "./styles";

import Loader from "../../components/common/Loader";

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
import { buildPayload } from "./helpers";

const ProgrammaticAPI = ({
  filters
}) => {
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
  ] = useFetchProgrammaticWidgetsData(buildPayload({ filters }));

  const Load = (flex = "1") => (
    <LoadingContainer style={{ flex }}>
      <Loader size="small" />
    </LoadingContainer>
  )

  return (
    <ProgrammaticAPIContainer>
      <Row>
        {
          isOverviewLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <OverviewWidget data={OVERVIEW_DATA} config={OVERVIEW_CONFIG} />
            </SkeletonContainer>
          )
        }
        {
          isCompareLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <SpendAnalysisWidget data={SPEND_ANALYSIS_DATA} config={SPEND_ANALYSIS_CONFIG} />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isFunnelLoading ? Load(2) : (
            <SkeletonContainer style={{ flex: "2" }}>
              <FunnelWidget data={HIRING_FUNNEL_DATA} config={HIRING_FUNNEL_CONFIG} />
            </SkeletonContainer>
          )
        }
        {
          isSpendAnalysisLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <CompareWidget data={COMPARE_DATA} config={COMPARE_CONFIG} />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isTimeLoading ? Load(2) : (
            <SkeletonContainer style={{ flex: "2" }}>
              <TimeDistributionWidget data={TIME_DISTRIBUTION_DATA} config={TIME_DISTRIBUTION_CONFIG} />
            </SkeletonContainer>
          )
        }
        {
          isGeographicLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <GeographicDistributionWidget data={GEOGRAPHIC_DISTRIBUTION_DATA} config={GEOGRAPHIC_DISTRIBUTION_CONFIG} />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isSourceWiseLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <SourceWiseWidget data={SOURCE_WISE_DATA} config={SOURCE_WISE_CONFIG} />
            </SkeletonContainer>
          )
        }
        {
          isPublisherLoading ? Load(2) : (
            <SkeletonContainer style={{ flex: "2" }}>
              <PublisherAnalysisWidget data={PUBLISHER_DATA} config={PUBLISHER_CONFIG} />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isPeriodLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <PeriodOverPeriodWidget data={PERIOD_OVER_PERIOD_DATA} config={PERIOD_OVER_PERIOD_CONFIG} filters={{
                "date": "2025-04-01 00:00:00 to 2025-04-30 23:59:59",
                "period": "pp",
                "weekStartDay": "1"
              }} triggerFilters={{
                "timeFilter": "Daily"
              }} />
            </SkeletonContainer>
          )
        }
      </Row>
      <Row>
        {
          isJobQualityLoading ? Load(1) : (
            <SkeletonContainer style={{ flex: "1" }}>
              <JobQualityWidget data={JOB_QUALITY_DATA} config={JOB_QUALITY_CONFIG} />
            </SkeletonContainer>
          )
        }
        {
          isCompensationLoading ? Load(3) : (
            <SkeletonContainer style={{ flex: "3" }}>
              <CompensationWidget data={JOB_COMPENSATION_DATA} config={JOB_COMPENSATION_CONFIG} />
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
            />
          )
        }
      </Row>
    </ProgrammaticAPIContainer>
  );
}

export default ProgrammaticAPI;
