import React from "react";

import { UnifiedViewContainer } from "./styles";

import Subheader from "../../components/Subheader";
import HiringGaps from "../../widgets/UnifiedView/HiringGaps";
import {
  HIRING_GAP_CONFIG,
  HIRING_GAP_DATA,
} from "../../constants/configs/UnifiedView/HiringGaps";
import AtRisk from "../../widgets/UnifiedView/AtRisk";
import {
  AT_RISK_CONFIG,
  AT_RISK_DATA,
} from "../../constants/configs/UnifiedView/AtRisk";
import EmployerBranding from "../../widgets/UnifiedView/EmployerBranding";
import {
  EMPLOYER_BRANDING_CONFIG,
  EMPLOYER_BRANDING_DATA,
} from "../../constants/configs/UnifiedView/EmployedBranding";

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

      {/* <div style={{ display: "flex", gap: "1rem" }}>
        <HiringGaps data={HIRING_GAP_DATA} config={HIRING_GAP_CONFIG} />
        <AtRisk data={AT_RISK_DATA} config={AT_RISK_CONFIG} />
      </div> */}

      <div style={{ display: "flex", gap: "1rem" }}>
        <EmployerBranding
          data={EMPLOYER_BRANDING_DATA}
          config={EMPLOYER_BRANDING_CONFIG}
        />
      </div>
    </UnifiedViewContainer>
  );
};

export default UnifiedView;
