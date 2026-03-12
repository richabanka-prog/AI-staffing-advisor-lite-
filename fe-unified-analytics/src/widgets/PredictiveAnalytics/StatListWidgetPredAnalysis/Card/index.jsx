import React from "react";

import {
  CardContainer,
  TopSection,
  BottomSection,
  ValueWrapper,
  SubtextWrapper,
  IconWrapper,
  Title,
  Value,
  SubtextContainer,
  Subtext,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import { IrisTooltip } from "@joveo/react-iris";
import { styled, Tooltip, tooltipClasses } from "@mui/material";
import LightTooltip from "../../../../pages/PredictiveAnalytics/components/LightTooltip";

const Card = ({
  icon,
  iconComponent,
  title,
  value,
  subtext,
  change,
  changeIcon,
  iconHeight = 24,
  iconWidth = 24,
  iconColor,
  backgroundColor,
}) => {
  console.log("PerformanceCard", { title, subtext, change, changeIcon });
  const hasSubtext = subtext || change;
  const subtextValue = subtext || change;

  // Check if icon is a React component or a string name
  const renderIcon = () => {
    if (iconComponent) {
      // If iconComponent is provided, render it directly
      const IconComponent = iconComponent;
      return (
        <IconComponent
          width={iconWidth}
          height={iconHeight}
          style={iconColor ? { color: iconColor } : undefined}
        />
      );
    } else if (icon) {
      // Otherwise, use the Icon component with the icon name
      return (
        <Icon
          name={icon}
          alt={icon}
          height={iconHeight}
          width={iconWidth}
          style={iconColor ? { color: iconColor } : undefined}
        />
      );
    }
    return null;
  };

  return (
    <CardContainer backgroundColor={backgroundColor}>
      <TopSection>
        <IconWrapper>{renderIcon()}</IconWrapper>
        <Title>{title}</Title>
      </TopSection>
      <BottomSection>
        <ValueWrapper>
          <Value>{value}</Value>
        </ValueWrapper>
        <SubtextWrapper>
          {hasSubtext && (
            <SubtextContainer>
              {changeIcon && (
                <Icon
                  name={changeIcon}
                  height={12}
                  width={12}
                  style={{
                    color: "#718096",
                    transform:
                      changeIcon === "arrow-down-solid"
                        ? "rotate(180deg)"
                        : "none",
                  }}
                />
              )}
              <LightTooltip title={"from last month"} arrow placement="right">
                <Subtext>{subtextValue}</Subtext>
              </LightTooltip>
            </SubtextContainer>
          )}
        </SubtextWrapper>
      </BottomSection>
    </CardContainer>
  );
};

export default Card;
