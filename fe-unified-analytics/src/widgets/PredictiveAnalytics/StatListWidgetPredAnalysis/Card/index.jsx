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
import { styled, Tooltip , tooltipClasses } from "@mui/material";

const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: '#718096',
    boxShadow: "0px -1px 1px rgba(0, 0, 0, 0.09), 0px 4px 4px rgba(0, 0, 0, 0.11)",
    fontSize: 10,
  },
  [`& .${tooltipClasses.arrow}`]: {
    "&:before, &:after": {
      border: "1px solid",
      borderColor: theme.palette.coolGray?.[300],
      boxShadow : "-1px 0px 1px 0px rgba(0, 0, 0, 0.09), 4px 0px 4px rgba(0, 0, 0, 0.11)",
    },
    color: theme.palette.common.white,
  },
}));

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
  console.log("PerformanceCard", {title , subtext, change, changeIcon});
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
        <IconWrapper>
          {renderIcon()}
        </IconWrapper>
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
                    color: '#718096',
                    transform: changeIcon === 'arrow-down-solid' ? 'rotate(180deg)' : 'none'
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