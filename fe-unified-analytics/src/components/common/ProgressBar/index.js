import React from "react";

import { BaseBar, Progress, ProgressBarContainer } from "./styles";

const ProgressBar = ({
  value,
  color,
  baseBarStyle = {},
  progressBarStyle = {},
}) => {
  return (
    <ProgressBarContainer>
      <BaseBar style={baseBarStyle} />
      <Progress width={`${value}%`} color={color} style={progressBarStyle} />
    </ProgressBarContainer>
  );
};

export default ProgressBar;
