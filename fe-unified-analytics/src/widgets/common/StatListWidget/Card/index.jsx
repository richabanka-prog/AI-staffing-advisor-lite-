import React from "react";

import {
  CardContainer,
  StatsContainer,
  Title,
  Value,
  Change,
} from "./styles";

import Icon from "../../../../components/common/Icon";

const Card = ({
  icon,
  title,
  value,
  change,
  changeIcon,
  iconHeight = 16,
  iconWidth = 16,
}) => {
  return (
    <CardContainer>
      <Icon name={icon} alt={icon} height={iconHeight} width={iconWidth} />
      <StatsContainer>
        <Title>{title}</Title>
        <Value>{value}</Value>
        {
          !!change && (
            <Change>
              {!!changeIcon && <Icon name={changeIcon} />}
              <span>{change}</span>
            </Change>
          )
        }
      </StatsContainer>
    </CardContainer>
  );
};

export default Card;