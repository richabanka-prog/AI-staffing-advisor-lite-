import React, { useState } from 'react';

import {
  DropdownDiv,
  DashboardDiv,
  DashboardName,
  OptionContainer,
  Text
} from "./styles";

import Icon from "../../../Icon";

import { PROGRAMMATIC_IDENTIFIERS } from '../../../../../constants/AppConstants';

const Option = ({
  icon,
  hoverIcon,
  text,
  active = false,
  expandable = false,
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
      <Icon name={(isHovering || active) ? hoverIcon : icon} alt={icon} height="18" width="18" />
      <Text active={active}>{text}</Text>
      {
        (!!expandable && !!expandableOptions?.length && isHovering) && (
          <DropdownDiv>
            {/* <DropdownTitle>Dashboard</DropdownTitle>
            <Separator /> */}
            {expandableOptions.map((opt) => (
              <DashboardDiv
                selected={opt.isActive}
                onClick={() => {
                  onSelectExpandedOption(opt?.id, PROGRAMMATIC_IDENTIFIERS.route)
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
