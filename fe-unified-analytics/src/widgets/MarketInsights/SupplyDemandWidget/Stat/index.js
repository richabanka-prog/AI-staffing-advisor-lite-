import React from 'react';

import {
  StatContainer,
  StatsContainer,
  Title,
  ValueText,
  Progress
} from "./styles"

import Icon from '../../../../components/common/Icon';

const Stat = ({
  icon,
  title,
  count,
  label,
  diffIcon,
  description
}) => {
  return (
    <StatContainer>
      <Icon name={icon} alt={icon} />
      <StatsContainer>
        <Title>{title}</Title>
        <ValueText><strong>{count}</strong>&nbsp;{label}</ValueText>
        <Progress />
        <ValueText>
          <Icon name={diffIcon} alt={diffIcon} />
          {description}
        </ValueText>
      </StatsContainer>
    </StatContainer>
  );
}

export default Stat;
