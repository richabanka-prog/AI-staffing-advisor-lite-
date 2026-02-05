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
  ValueContainer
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
  diff,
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
        <ValueContainer>
          <Value>{value}</Value>
          {
            description && <Description>{description}</Description>
          }
        </ValueContainer>
      </Tooltip>
    ) : (
      valueElement
    );

  if (titleAtTop) {
    return (
      <StatsCardContainer>
        {
          !!icon && (
            <Icon name={icon} alt={icon} height={iconHeight} width={iconWidth} />
          )
        }
        <StatsContainer>
          <TitleContainer>
            <Title>{title}</Title>
            {
              !!infoText && (
                <InfoPopup text={infoText} />
              )
            }
          </TitleContainer>
          {
            (!!value || !!description) && (
              <>
                <ValueLabelContainer>
                  {valueToRender}
                  {
                    !!label && (
                      <LabelContainer>
                        <LabelText>{label}</LabelText>
                      </LabelContainer>
                    )
                  }
                </ValueLabelContainer>
                {
                  !!diff && (
                    <Description>
                      {diffIcon && (
                        <Icon
                          name={diffIcon}
                          alt={diffIcon}
                          style={{ marginRight: "0.25rem" }}
                        />
                      )}
                      {"  "}
                      {diff}
                    </Description>
                  )
                }
              </>
            )
          }
          {
            !(!value || !!diff) && (
              <EmptyText
                text="No data available"
                style={{
                  color: "var(--Plain-Gray-400, #9FA6B2)",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  width: "max-content",
                }}
              />
            )
          }
        </StatsContainer>
      </StatsCardContainer>
    )
  }

  return (
    <StatsCardContainer>
      {
        !!icon && (
          <Icon name={icon} alt={icon} height={iconHeight} width={iconWidth} />
        )
      }
      <StatsContainer>
        {valueToRender}
        {
          (!!value || !!description) && (
            <>
              <ValueLabelContainer>
                <Title>{title}</Title>
                {
                  !!label && (
                    <LabelContainer>
                      <LabelText>{label}</LabelText>
                    </LabelContainer>
                  )
                }
              </ValueLabelContainer>
              {
                !!diff && (
                  <Description>
                    {
                      diffIcon && (
                        <Icon
                          name={diffIcon}
                          alt={diffIcon}
                          style={{
                            marginRight: "0.25rem",
                          }}
                        />
                      )
                    }
                    {"  "}
                    {diff}
                  </Description>
                )
              }
            </>
          )
        }
        {
          !(!value || !!diff) && (
            <EmptyText
              text="No data available"
              style={{
                color: "var(--Plain-Gray-400, #9FA6B2)",
                fontSize: "0.9rem",
                fontWeight: 500,
                width: "max-content",
              }}
            />
          )
        }
      </StatsContainer>
    </StatsCardContainer>
  );
};

export default StatsCard;
