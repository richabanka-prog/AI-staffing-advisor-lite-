import React, { useState } from "react";

import {
  Description,
  StatsCardContainer,
  StatsContainer,
  Title,
  ValueLabelContainer,
  LabelContainer,
  LabelText,
  Value,
  TooltipText,
  AdditionalInfo,
  TitleContainer,
  InfoContainer,
  InfoTextContainer,
  InfoArrow,
} from "./styles";

import Icon from "../Icon";
import EmptyText from "../EmptyText";
import Tooltip from "../Tooltip";

const StatsCard = ({
  icon,
  title,
  value,
  additionalInfo = null,
  actualValue = null,
  label,
  description,
  screenWidth,
  diffIcon = null,
  iconHeight = 16,
  iconWidth = 16,
  titleAtTop = false,
  showActualValueOnHover = false,
  infoText = null,
}) => {
  const [isInfoHovering, setIsInfoHovering] = useState(false);

  const valueElement = (
    <Value screenWidth={screenWidth}>
      {value} <AdditionalInfo>{additionalInfo}</AdditionalInfo>
    </Value>
  );

  const tooltipText = <TooltipText>{actualValue}</TooltipText>;

  const valueToRender =
    showActualValueOnHover && actualValue ? (
      <Tooltip text={tooltipText} position="right">
        <Value screenWidth={screenWidth}>{value}</Value>
      </Tooltip>
    ) : (
      valueElement
    );

  return (
    <StatsCardContainer>
      {!!icon && (
        <Icon name={icon} alt={icon} height={iconHeight} width={iconWidth} />
      )}
      <StatsContainer>
        {!!titleAtTop ? (
          <TitleContainer>
            <Title screenWidth={screenWidth}>{title}</Title>
            {!!infoText && (
              <InfoContainer>
                <Icon
                  name="info"
                  height={14}
                  width={14}
                  onMouseEnter={() => setIsInfoHovering(true)}
                  onMouseLeave={() => setIsInfoHovering(false)}
                />
                {isInfoHovering && (
                  <>
                    <InfoTextContainer screenWidth={screenWidth}>
                      {infoText}
                    </InfoTextContainer>
                    <InfoArrow />
                  </>
                )}
              </InfoContainer>
            )}
          </TitleContainer>
        ) : (
          valueToRender
        )}
        {!!value || !!description ? (
          <>
            <ValueLabelContainer>
              {!!titleAtTop ? (
                valueToRender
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
