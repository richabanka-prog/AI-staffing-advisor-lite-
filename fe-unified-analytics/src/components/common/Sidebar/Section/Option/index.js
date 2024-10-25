import React, { useState } from 'react';

import {
  DropdownDiv,
  DashboardDiv,
  DashboardName,
  OptionContainer,
  Text
} from "./styles";

import Icon from "../../../Icon";

import { CUSTOM_DASHBOARDS_ROUTE } from '../../../../../constants/AppRoutes';

const Option = ({
  icon,
  hoverIcon,
  text,
  active = false,
  expandable = false,
  isLocked = false,
  expandableOptions = [],
  onSelectExpandedOption,
  onClick
}) => {
  const [isHovering, toggleHovering] = useState(false);

  return (
    <OptionContainer
      active={active}
      onMouseEnter={() => toggleHovering(true)}
      onMouseLeave={() => toggleHovering(false)}
      onClick={() => {
        if (!expandable) {
          onClick()
        }
      }}
    >
      <Icon name={(active) ? hoverIcon : icon} alt={icon} height="18" width="18" />
      <Text active={active}>{text}</Text>
      {
        !!isLocked && <Icon name="lock" />
      }
      {
        (!!expandable && !!expandableOptions?.length && isHovering) && (
          <DropdownDiv>
            {expandableOptions.map((opt) => (
              <DashboardDiv
                key={opt.id}
                selected={opt.isActive}
                onClick={() => {
                  onSelectExpandedOption(opt?.id, CUSTOM_DASHBOARDS_ROUTE)
                  toggleHovering(false)
                }}
              >
                <Icon
                  name={
                    opt.iconName
                      ? opt.iconName
                      : "custom-dashboard"
                  }
                />
                <DashboardName selected={opt.isActive}>
                  {opt.name}
                </DashboardName>
              </DashboardDiv>
            ))}
          </DropdownDiv>
        )
      }
    </OptionContainer>
  );
}

export default Option;
