import React from 'react';

import {
  BaseBar,
  Progress,
  ProgressBarContainer
} from './styles';

const ProgressBar = ({
  value,
  color
}) => {
  return (
    <ProgressBarContainer>
      <BaseBar />
      <Progress width={`${value}%`} color={color} />
    </ProgressBarContainer>
  );
}

export default ProgressBar;
