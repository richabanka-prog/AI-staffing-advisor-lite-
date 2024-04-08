import React from 'react';

import {
  Explanation,
  StatsCardContainer, StatsContainer, Title, Value,
} from "./styles"

import Icon from '../Icon';

const StatsCard = ({
  icon,
  title,
  value,
  description,
}) => {
  return (
    <StatsCardContainer>
      {
        !!icon && <Icon name={icon} alt={icon} height="16" width="24" />
      }
      <StatsContainer>
        <Title>{title}</Title>
        <Value>{value}</Value>
        <Explanation>{description}</Explanation>
      </StatsContainer>
    </StatsCardContainer>
  );
}

export default StatsCard;
