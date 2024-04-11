import React from 'react';

import {
  Explanation,
  StatsCardContainer,
  StatsContainer,
  Title,
  ValueLabelContainer,
  LabelContainer,
  LabelText,
  Value,
} from "./styles"

import Icon from '../Icon';

const StatsCard = ({
  icon,
  title,
  value,
  label,
  description,
}) => {
  return (
    <StatsCardContainer>
      {
        !!icon && <Icon name={icon} alt={icon} height="16" width="24" />
      }
      <StatsContainer>
        <Title>{title}</Title>
        <ValueLabelContainer>
          <Value>{value}</Value>
          {
            !!label && (
              <LabelContainer>
                <LabelText>{label}</LabelText>
              </LabelContainer>
            )
          }
        </ValueLabelContainer>
        <Explanation>{description}</Explanation>
      </StatsContainer>
    </StatsCardContainer>
  );
}

export default StatsCard;
