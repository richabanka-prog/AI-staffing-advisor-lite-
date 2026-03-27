import React, { useEffect, useState } from "react";

import { TabContainer, Option, InfoContainer, Arrow, Badge, CloseButton } from "./styles";

import Icon from "../Icon";

const Tab = ({
  options,
  displayKey = "title",
  valueKey = "value",
  badgeKey = "badge",
  iconKey = "icon",
  activeIconKey = "activeIcon",
  selected,
  onTabChange,
  tabOptionStyle,
  enableTabRemoval = false,
  onTabRemoval,
}) => {
  const [active, setActive] = useState("");
  const [isHovering, toggleHovering] = useState(false);
  const [hoverId, setHoverId] = useState("");

  useEffect(() => {
    setActive(selected || "");
  }, [selected]);

  return (
    <TabContainer>
      {!!options?.length &&
        options.map((item) => (
          <Option
            key={JSON.stringify(item)}
            active={active === item[displayKey] || active === item[valueKey]}
            disabled={item.disabled}
            onMouseEnter={() => {
              if (item?.disabled || enableTabRemoval) {
                toggleHovering(true);
                setHoverId(JSON.stringify(item));
              }
            }}
            onMouseLeave={() => {
              if (item?.disabled || enableTabRemoval) {
                toggleHovering(false);
                setHoverId("");
              }
            }}
            onClick={(e) => {
              if (e.target.closest(".close-button")) {
                return;
              }
              if (!item?.disabled) {
                onTabChange(item);
              }
            }}
            tabOptionStyle={tabOptionStyle}
          >
            {!!item?.[iconKey] && (
              <Icon
                name={
                  (active === item[displayKey] || active === item[valueKey])
                    ? item?.[activeIconKey] || item[iconKey]
                    : item[iconKey]
                }
                alt={item[displayKey] || item[valueKey]}
                height="20"
                width="20"
              />
            )}
            {!!item?.renderTitleText ? item.renderTitleText() : item[displayKey]}
            {!!item?.[badgeKey] && <Badge>{item[badgeKey]}</Badge>}
            {isHovering &&
              !enableTabRemoval &&
              hoverId === JSON.stringify(item) &&
              item?.disabledText && (
                <>
                  <InfoContainer>{item?.disabledText}</InfoContainer>
                  <Arrow />
                </>
              )}
            {isHovering && !!enableTabRemoval && hoverId === JSON.stringify(item) && (
              <CloseButton
                className="close-button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTabRemoval(item);
                }}
              >
                <Icon name="close" height={10} width={10} />
              </CloseButton>
            )}
          </Option>
        ))}
    </TabContainer>
  );
};

export default Tab;
