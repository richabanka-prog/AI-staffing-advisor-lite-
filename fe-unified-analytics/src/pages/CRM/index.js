import React from 'react';

import {
  CRMContainer,
} from "./styles"

import Subheader from '../../components/Subheader';
import TableWidget from '../../widgets/common/TableWidget';
import { CAMPAIGN_BREAKDOWN_CONFIG, CAMPAIGN_BREAKDOWN_DATA } from '../../constants/configs/CRM/CampaignBreakdown';
import FunnelWidget from '../../widgets/common/FunnelWidget';
import { APPLY_TO_HIRE_FUNNEL_CONFIG, APPLY_TO_HIRE_FUNNEL_DATA } from '../../constants/configs/CRM/ApplytoHireFunnel';
import LineChartWithProgressStatsWidget from '../../widgets/common/LineChartWithProgressStatsWidget';
import { TALENT_POOL_QUALITY_SCORE_CONFIG, TALENT_POOL_QUALITY_SCORE_DATA } from '../../constants/configs/CRM/TalentPoolQualityScore';
import { JOBS_WITH_CANDIDATES_IN_POOL_CONFIG, JOBS_WITH_CANDIDATES_IN_POOL_DATA } from '../../constants/configs/CRM/JobsWithCandidates';
import PieChartWithLegendsWidget from '../../widgets/common/PiechartWithLegendsWidget';
import { BREAKDOWN_BY_CONFIG, BREAKDOWN_BY_DATA } from '../../constants/configs/CRM/BreakdownBy';
import GeographicDistributionWidget from '../../widgets/common/GeographicDistributionWidget';
import { TALENT_GEOGRAPHIC_DISTRIBUTION_CONFIG, TALENT_GEOGRAPHIC_DISTRIBUTION_DATA } from '../../constants/configs/CRM/TalentGeographicDistribution';
import StatCardWidget from '../../widgets/common/StatCardWidget';
import { TOTAL_TALENT_POOL_CONFIG, TOTAL_TALENT_POOL_DATA } from '../../constants/configs/CRM/TotalTalentPool';
import { ACTIVE_TALENT_POOL_CONFIG, ACTIVE_TALENT_POOL_DATA } from '../../constants/configs/CRM/ActiveTalentPool';
import { OUTREACH_TO_APPLY_CONFIG, OUTREACH_TO_APPLY_DATA } from '../../constants/configs/CRM/OutreachToApply';
import { APPLY_TO_HIRE_CONFIG, APPLY_TO_HIRE_DATA } from '../../constants/configs/CRM/ApplyToHire';
import { TALENT_POOL_HIRES_CONFIG, TALENT_POOL_HIRES_DATA } from '../../constants/configs/CRM/TalentPoolHires';
import OutreachToApplyDetailsWidget from '../../widgets/CRM/OutreachToApplyDetailsWidget';
import { OUTREACH_TO_APPLY_DETAILS_CONFIG } from '../../constants/configs/CRM/OutreachToApplyDetails';
import BarChartWidget from '../../widgets/common/BarChartWidget';
import { TALENT_POOL_OVERVIEW_CONFIG } from '../../constants/configs/CRM/TalentPoolOverview';

const CRM = ({
  username,
  hierarchyData,
  viewMode,
  views,
  dashboards,
  isDbLoading = false
}) => {
  return (
    <CRMContainer>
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
      <div style={{ display: "flex", gap: "1rem" }}>
        <StatCardWidget
          data={TOTAL_TALENT_POOL_DATA}
          config={TOTAL_TALENT_POOL_CONFIG}
        />
        <StatCardWidget
          data={ACTIVE_TALENT_POOL_DATA}
          config={ACTIVE_TALENT_POOL_CONFIG}
        />
        <StatCardWidget
          data={OUTREACH_TO_APPLY_DATA}
          config={OUTREACH_TO_APPLY_CONFIG}
        />
        <StatCardWidget
          data={APPLY_TO_HIRE_DATA}
          config={APPLY_TO_HIRE_CONFIG}
        />
        <StatCardWidget
          data={TALENT_POOL_HIRES_DATA}
          config={TALENT_POOL_HIRES_CONFIG}
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <BarChartWidget
          config={TALENT_POOL_OVERVIEW_CONFIG}
        />
        <PieChartWithLegendsWidget
          data={BREAKDOWN_BY_DATA}
          config={BREAKDOWN_BY_CONFIG}
        />
        <GeographicDistributionWidget
          data={TALENT_GEOGRAPHIC_DISTRIBUTION_DATA}
          config={TALENT_GEOGRAPHIC_DISTRIBUTION_CONFIG}
        />
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <LineChartWithProgressStatsWidget
          data={TALENT_POOL_QUALITY_SCORE_DATA}
          config={TALENT_POOL_QUALITY_SCORE_CONFIG}
        />
        <PieChartWithLegendsWidget
          data={JOBS_WITH_CANDIDATES_IN_POOL_DATA}
          config={JOBS_WITH_CANDIDATES_IN_POOL_CONFIG}
        />
        <OutreachToApplyDetailsWidget
          config={OUTREACH_TO_APPLY_DETAILS_CONFIG}
        />
      </div>
      <FunnelWidget
        data={APPLY_TO_HIRE_FUNNEL_DATA}
        config={APPLY_TO_HIRE_FUNNEL_CONFIG}
      />
      <TableWidget
        data={CAMPAIGN_BREAKDOWN_DATA}
        config={CAMPAIGN_BREAKDOWN_CONFIG}
      />
    </CRMContainer>
  );
}

export default CRM;
