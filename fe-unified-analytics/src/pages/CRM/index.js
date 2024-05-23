import React, { useEffect } from 'react';

import {
  CRMContainer,
} from "./styles"

import Subheader from '../../components/Subheader';
import TableWidget from '../../widgets/common/SimpleTableWidget';
import { CAMPAIGN_BREAKDOWN_CONFIG, CAMPAIGN_BREAKDOWN_DATA } from '../../constants/configs/CRM/CampaignBreakdown';
import FunnelWidget from '../../widgets/common/FunnelWidget';
import { APPLY_TO_HIRE_FUNNEL_CONFIG, APPLY_TO_HIRE_FUNNEL_DATA } from '../../constants/configs/CRM/ApplytoHireFunnel';
import LineChartWithProgressStatsWidget from '../../widgets/common/LineChartWithProgressStatsWidget';
import { TALENT_POOL_QUALITY_SCORE_CONFIG, TALENT_POOL_QUALITY_SCORE_DATA } from '../../constants/configs/CRM/TalentPoolQualityScore';
import PieChartWithLegendsWidget from '../../widgets/common/PiechartWithLegendsWidget';
import { BREAKDOWN_BY_CONFIG, BREAKDOWN_BY_DATA } from '../../constants/configs/CRM/BreakdownBy';
import GeographicDistributionWidget from '../../widgets/common/GeographicDistributionWidget';
import { TALENT_GEOGRAPHIC_DISTRIBUTION_CONFIG, TALENT_GEOGRAPHIC_DISTRIBUTION_DATA } from '../../constants/configs/CRM/TalentGeographicDistribution';
import OutreachToApplyDetailsWidget from '../../widgets/CRM/OutreachToApplyDetailsWidget';
import { OUTREACH_TO_APPLY_DETAILS_CONFIG } from '../../constants/configs/CRM/OutreachToApplyDetails';
import StatListWithIconWidget from '../../widgets/common/StatListWithIconWidget';
import { TALENT_POOL_CONFIG, TALENT_POOL_DATA } from '../../constants/configs/CRM/TalentPool';
import Mixpanel from '../../services/MixPanel';

const CRM = ({
  username,
  hierarchyData,
  viewMode,
  views,
  dashboards,
  isDbLoading = false
}) => {

  useEffect(() => {
    Mixpanel.trackEvent("CRM Analytics Opened", {});
  }, []);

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
        <StatListWithIconWidget
          data={TALENT_POOL_DATA}
          config={TALENT_POOL_CONFIG}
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
        <div style={{ flex: 1 }}>
          <LineChartWithProgressStatsWidget
            data={TALENT_POOL_QUALITY_SCORE_DATA}
            config={TALENT_POOL_QUALITY_SCORE_CONFIG}
          />
        </div>
        <div style={{ flex: 3, display: "flex" }}>
          <OutreachToApplyDetailsWidget
            config={OUTREACH_TO_APPLY_DETAILS_CONFIG}
          />
        </div>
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
