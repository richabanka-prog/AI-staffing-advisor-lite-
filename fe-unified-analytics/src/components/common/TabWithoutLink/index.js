import React, { useEffect, useState } from "react";

import {
  TabWithoutLinkContainer,
  Option,
  InfoContainer,
  Arrow,
  Badge,
} from "./styles";

const TabWithoutLink = ({
  options,
  displayKey = "title",
  badgeKey = "badge",
  selected,
  onTabChange,
  tabOptionStyle,
}) => {
  const [active, setActive] = useState("");
  const [isHovering, toggleHovering] = useState(false);
  const [hoverId, setHoverId] = useState("");

  useEffect(() => {
    setActive(selected || "");
  }, [selected]);

  console.log(
    "options",
    options,
    "displayKey",
    displayKey,
    "badgeKey",
    badgeKey,
    "selected",
    selected,
    "active",
    active,
    "isHovering",
    isHovering,
    "hoverId",
    hoverId
  );

  return (
    <TabWithoutLinkContainer>
      {!!options?.length &&
        options.map((item) => (
          <Option
            key={JSON.stringify(item)}
            active={active === item[displayKey]}
            disabled={item.disabled}
            onMouseEnter={() => {
              if (item?.disabled) {
                toggleHovering(true);
                setHoverId(JSON.stringify(item));
              }
            }}
            onMouseLeave={() => {
              if (item?.disabled) {
                toggleHovering(false);
                setHoverId("");
              }
            }}
            onClick={() => {
              if (!item?.disabled) {
                onTabChange(item[displayKey]);
              }
            }}
            tabOptionStyle={tabOptionStyle}
          >
            {!!item?.renderTitleText
              ? item.renderTitleText()
              : item[displayKey]}
            {!!item?.[badgeKey] && <Badge>{item[badgeKey]}</Badge>}
            {isHovering &&
              hoverId === JSON.stringify(item) &&
              item?.disabledText && (
                <>
                  <InfoContainer>{item?.disabledText}</InfoContainer>
                  <Arrow />
                </>
              )}
          </Option>
        ))}
    </TabWithoutLinkContainer>
  );
};

export default TabWithoutLink;
