import React from "react";

import { BaseBar, Progress, ProgressBarContainer } from "./styles";

const ProgressBar = ({
  value,
  color,
  backgroundColor,
  overfillColor,
  baseBarStyle = {},
  progressBarStyle = {},
}) => {
  const isOverfill = value > 100;
  const displayWidth = Math.min(100, Math.max(0, value));
  const fillColor = isOverfill && overfillColor != null ? overfillColor : color;
  return (
    <ProgressBarContainer>
      <BaseBar backgroundColor={backgroundColor} style={baseBarStyle} />
      <Progress
        width={`${displayWidth}%`}
        color={fillColor}
        style={progressBarStyle}
      />
    </ProgressBarContainer>
  );
};

export default ProgressBar;
