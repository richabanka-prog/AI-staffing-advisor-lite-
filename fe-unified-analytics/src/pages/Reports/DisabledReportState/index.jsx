import React from "react";
import {
  DisabledReportStateContainer,
  DisabledReportHeadering,
  DisabledReportSubheading,
} from "./styles";

const DisabledReportState = ({ selectedTab, disabledReportContainerStyles }) => {
  return (
    <DisabledReportStateContainer style={disabledReportContainerStyles}>
      <DisabledReportHeadering>Select a specific client to view insights</DisabledReportHeadering>
      <DisabledReportSubheading>
        Select the instance and client to enable the {selectedTab} report.
      </DisabledReportSubheading>
    </DisabledReportStateContainer>
  );
};

export default DisabledReportState;
