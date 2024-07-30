import React from "react";

import { UnifiedViewContainer, ContentContainer } from "./styles";

import Subheader from "../../components/Subheader";

import DonutChartWidget from "../../widgets/common/DonutChartWidget";
import StatWithProgressBarsWidget from "../../widgets/common/StatWithProgressBarsWidget"
import EmployerBranding from "../../widgets/UnifiedView/EmployerBranding"
import HiringGaps from "../../widgets/UnifiedView/HiringGaps"

import { SPEND_OVERVIEW_CONFIG, SPEND_OVERVIEW_DATA } from "../../configs/UnifiedView/SpendOverview";
import { AT_RISK_CONFIG, AT_RISK_DATA } from "../../configs/UnifiedView/AtRisk";
import { EMPLOYER_BRANDING_CONFIG, EMPLOYER_BRANDING_DATA } from "../../configs/UnifiedView/EmployedBranding";
import { HIRING_GAP_CONFIG, HIRING_GAP_DATA } from "../../configs/UnifiedView/HiringGaps";
import CurrentHiringPipelineWidget from "../../widgets/UnifiedView/CurrentHiringPipelineWidget";
import { CURRENT_HIRING_PIPELINE_CONFIG, CURRENT_HIRING_PIPELINE_DATA } from "../../configs/UnifiedView/CurrentHiringPipeline";
import StatListBreakupChartWidget from "../../widgets/common/StatListWithBreakupChartWidget";
import { OPEN_JOBS_OVERVIEW_CONFIG, OPEN_JOBS_OVERVIEW_DATA } from "../../configs/UnifiedView/OpenJobsOverview";
import StatListWithChartWidget from "../../widgets/common/StatListWithChartWidget";
import { HIRING_OVERVIEW_CONFIG, HIRING_OVERVIEW_DATA } from "../../configs/UnifiedView/HiringOverview";
import OverviewWidget from "../../widgets/common/OverviewWidget";
import { OVERVIEW_CONFIG, OVERVIEW_DATA } from "../../configs/UnifiedView/Overview";
import VisitorsEngagementWidget from "../../widgets/UnifiedView/VisitorsEngagementWidget";
import { VISITORS_ENGAGEMENT_CONFIG, VISITORS_ENGAGEMENT_DATA } from "../../configs/UnifiedView/VisitorsEngagement";
import ClickApplyHireWidget from "../../widgets/UnifiedView/ClickApplyHireWidget";
import { CLICK_APPLY_HIRE_CONFIG, CLICK_APPLY_HIRE_DATA } from "../../configs/UnifiedView/ClickApplyHire";
import SourcingEfficiencyWidget from "../../widgets/UnifiedView/SourcingEfficiencyWidget";
import { SOURCING_EFFICIENCY_CONFIG, SOURCING_EFFICIENCY_DATA } from "../../configs/UnifiedView/SourcingEfficiency";
import SourcingOverviewWidget from "../../widgets/UnifiedView/SourcingOverviewWidget";
import { SOURCE_BREAKDOWN_CONFIG, SOURCE_BREAKDOWN_DATA, SOURCING_OVERVIEW_CONFIG, SOURCING_OVERVIEW_DATA } from "../../configs/UnifiedView/SourceBreakdown";
import PieChartWithLegendsWidget from "../../widgets/common/PiechartWithLegendsWidget";
import { VISITORS_BY_CONFIG, VISITORS_BY_DATA } from "../../configs/CareerSite/VisitorsBy";
import { DIVERSITY_CONFIG, DIVERSITY_DATA } from "../../configs/UnifiedView/Diverity";
import { LineChartWithBreakupWidgetContainer } from "../../widgets/common/LineChartWithBreakupWidget/styles";
import LineChartWithBreakupWidget from "../../widgets/common/LineChartWithBreakupWidget";

const UnifiedView = ({
  username,
  hierarchyData,
  viewMode,
  views,
  dashboards,
  isDbLoading = false,
}) => {
  return (
    <UnifiedViewContainer>
      <Subheader
        name={username}
        selectedDate={null}
        hierarchyData={hierarchyData}
        dashboards={dashboards}
        viewMode={viewMode}
        views={views}
        onDateChange={() => { }}
        datePickerDisabled={isDbLoading}
      />
      <ContentContainer>
        <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
          <div style={{ flex: 1 }}>
            <OverviewWidget
              data={OVERVIEW_DATA}
              config={OVERVIEW_CONFIG}
            />
          </div>
          {/* <div style={{ flex: 1 }}>
            <StatListBreakupChartWidget
              data={OPEN_JOBS_OVERVIEW_DATA}
              config={OPEN_JOBS_OVERVIEW_CONFIG}
            />
          </div> */}
          <div style={{ flex: 1 }}>
            <StatListWithChartWidget
              data={HIRING_OVERVIEW_DATA}
              config={HIRING_OVERVIEW_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <DonutChartWidget
              data={SPEND_OVERVIEW_DATA}
              config={SPEND_OVERVIEW_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "60vh" }}>
          <div style={{ flex: 1 }}>
            <VisitorsEngagementWidget
              data={VISITORS_ENGAGEMENT_DATA}
              config={VISITORS_ENGAGEMENT_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <PieChartWithLegendsWidget
              data={SOURCE_BREAKDOWN_DATA}
              config={SOURCE_BREAKDOWN_CONFIG}
            />
          </div>
          <div style={{ flex: 1 }}>
            <SourcingEfficiencyWidget
              data={SOURCING_EFFICIENCY_DATA}
              config={SOURCING_EFFICIENCY_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "40vh" }}>
          <div style={{ flex: 4 }}>
            <ClickApplyHireWidget
              data={CLICK_APPLY_HIRE_DATA}
              config={CLICK_APPLY_HIRE_CONFIG}
            />
          </div>
          <div style={{ flex: 2 }}>
            <PieChartWithLegendsWidget
              data={DIVERSITY_DATA}
              config={DIVERSITY_CONFIG}
              filters={{
                diversity: "Ethnicity"
              }}
              onTriggerLocalFilter={(opt) => {
                console.log({ opt })
              }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", height: "40vh" }}>
          <div style={{ flex: 1 }}>
            <CurrentHiringPipelineWidget
              data={CURRENT_HIRING_PIPELINE_DATA}
              config={CURRENT_HIRING_PIPELINE_CONFIG}
            />
          </div>
        </div>
      </ContentContainer>
    </UnifiedViewContainer>
  );
};

export default UnifiedView;
