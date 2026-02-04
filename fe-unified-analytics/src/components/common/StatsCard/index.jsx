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
  TooltipText,
  AdditionalInfo,
  TitleContainer,
  SubMetricValue,
} from "./styles";

import Icon from "../Icon";
import EmptyText from "../EmptyText";
import Tooltip from "../Tooltip";
import InfoPopup from "../InfoPopup";

const StatsCard = ({
  icon,
  title,
  value,
  actualValue = null,
  label,
  description,
  diffIcon = null,
  iconHeight = 16,
  iconWidth = 16,
  titleAtTop = false,
  showActualValueOnHover = false,
  infoText = null,
}) => {
  const valueElement = (
    <>
      <Value>{value}</Value>
      {
        !!description && (
          <Description>{description}</Description>
        )
      }
    </>
  );

  const tooltipText = <TooltipText>{actualValue}</TooltipText>;

  const valueToRender =
    showActualValueOnHover && actualValue ? (
      <Tooltip text={tooltipText} position="right">
        <Value>{value}</Value>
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
            <Title>{title}</Title>
            {
              !!infoText && (
                <InfoPopup text={infoText} />
              )
            }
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
                <Title>{title}</Title>
              )}
              {!!label && (
                <LabelContainer>
                  <LabelText>{label}</LabelText>
                </LabelContainer>
              )}
            </ValueLabelContainer>
            {!!description && (
              <Description>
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
