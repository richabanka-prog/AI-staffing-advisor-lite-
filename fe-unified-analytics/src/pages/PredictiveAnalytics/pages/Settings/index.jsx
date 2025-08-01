import React from "react";
import RiskScoreThresholds from "./components/RiskScoreThresholds";
import { SettingsContainer } from "./styles";

const Settings = () => {
  return (
    <SettingsContainer>
      <RiskScoreThresholds />
    </SettingsContainer>
  );
};

export default Settings; 