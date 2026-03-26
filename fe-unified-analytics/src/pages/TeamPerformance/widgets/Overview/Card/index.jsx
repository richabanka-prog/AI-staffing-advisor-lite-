import React from "react";

import {
  Description,
  StatsCardContainer,
  StatsContainer,
  Title,
  ValueLabelContainer,
  LabelContainer,
  LabelText,
  Value,
} from "./styles";

import Icon from "../../../../../components/common/Icon";
import EmptyText from "../../../../../components/common/EmptyText";

const StatsCard = ({
  icon,
  title,
  value,
  label,
  description,
  screenWidth,
  diffIcon = null,
  iconHeight = 16,
  iconWidth = 16,
  titleAtTop = false,
}) => {
  return (
    <StatsCardContainer>
      {!!icon && <Icon name={icon} alt={icon} height={iconHeight} width={iconWidth} />}
      <StatsContainer>
        {!!titleAtTop ? (
          <Title screenWidth={screenWidth}>{title}</Title>
        ) : (
          <Value screenWidth={screenWidth}>{value}</Value>
        )}
        {!!value || !!description ? (
          <>
            <ValueLabelContainer>
              {!!titleAtTop ? (
                <Value screenWidth={screenWidth}>{value}</Value>
              ) : (
                <Title screenWidth={screenWidth}>{title}</Title>
              )}
              {!!label && (
                <LabelContainer>
                  <LabelText>{label}</LabelText>
                </LabelContainer>
              )}
            </ValueLabelContainer>
            {!!description && (
              <Description screenWidth={screenWidth}>
                {diffIcon && (
                  <Icon
                    name={diffIcon}
                    alt={diffIcon}
                    height="6"
                    width="10"
                    style={{
                      marginRight: "0.25rem",
                    }}
                  />
                )}
                {"  "}
                {description}
              </Description>
            )}
          </>
        ) : (
          <EmptyText
            text="No data available"
            style={{
              color: "var(--Plain-Gray-400, #9FA6B2)",
              fontSize: "0.9rem",
              fontWeight: 500,
              width: "max-content",
            }}
          />
        )}
      </StatsContainer>
    </StatsCardContainer>
  );
};

export default StatsCard;
