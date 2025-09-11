import React, { useState } from 'react';

import {
  DropdownDiv,
  DashboardDiv,
  DashboardName,
  OptionContainer,
  Text,
  TextContainer
} from "./styles";

import Icon from "../../../../../../components/common/Icon";
import Tooltip from '../../../../../../components/common/Tooltip';

import { CUSTOM_DASHBOARDS_ROUTE } from '../../../../../../constants/AppRoutes';

const Option = ({
  expandPosition,
  text,
  active = false,
  expandable = false,
  isLocked = false,
  expandableOptions = [],
  isExpanded = true,
  onSelectExpandedOption,
  onClick
}) => {
  const [isHovering, toggleHovering] = useState(false);

  return (
    <OptionContainer
      active={active}
      onMouseEnter={() => toggleHovering(true)}
      onMouseLeave={() => toggleHovering(false)}
      isExpanded={isExpanded}
      onClick={() => {
        if (!expandable) {
          onClick()
        }
      }}
    >
      <Tooltip text={!isExpanded ? text : ""} position='right'>
        {/* <Icon name={(active) ? hoverIcon : icon} alt={icon} height="18" width="18" /> */}
        {
          isExpanded && (
            <TextContainer>
              <Text active={active}>{text}</Text>
              {
                (!!expandable && !!expandableOptions?.length) && <Icon name="chevron-down" />
              }
            </TextContainer>
          )
        }
        {
          (!!isLocked && isExpanded) && <Icon name="lock" />
        }
        {
          (!!expandable && !!expandableOptions?.length && isHovering) && (
            <DropdownDiv expandPosition={expandPosition}>
              {expandableOptions.map((opt) => (
                <DashboardDiv
                  key={opt.name || opt.label}
                  selected={opt.isActive}
                  onClick={() => {
                    onSelectExpandedOption(opt, text)
                    toggleHovering(false)
                  }}
                >
                  {/* <Icon
                    name={
                      opt.iconName
                        ? opt.iconName
                        : "custom-dashboard"
                    }
                  /> */}
                  <DashboardName selected={opt.isActive}>
                    {opt.label}
                  </DashboardName>
                </DashboardDiv>
              ))}
            </DropdownDiv>
          )
        }
      </Tooltip>
    </OptionContainer>
  );
}

export default Option;
