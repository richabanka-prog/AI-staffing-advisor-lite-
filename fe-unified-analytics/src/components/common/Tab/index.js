import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { TabContainer, Option, InfoContainer, Arrow, Badge } from "./styles";

const Tab = ({
  options,
  displayKey = "title",
  linkKey = "redirect",
  badgeKey = "badge",
  selected,
  link = true,
  onTabChange,
  tabOptionStyle,
}) => {
  let [searchParams] = useSearchParams();
  const [active, setActive] = useState("");
  const [isHovering, toggleHovering] = useState(false);
  const [hoverId, setHoverId] = useState("");

  useEffect(() => {
    setActive(selected || "");
  }, [selected]);

  console.log(
    "options",
    options,
    options,
    "displayKey",
    displayKey,
    "linkKey",
    linkKey,
    "badgeKey",
    badgeKey,
    "selected",
    selected,
    "link",
    link,
    "active",
    active,
    "isHovering",
    isHovering,
    "hoverId",
    hoverId
  );

  return (
    <TabContainer>
      {!!options?.length &&
        options.map((item) =>
          !!link ? (
            <Link
              to={{
                pathname: item[linkKey],
                search: new URLSearchParams(
                  Object.fromEntries([...searchParams])
                ).toString(),
              }}
              key={JSON.stringify(item)}
              onClick={(e) => {
                if (item?.disabled) {
                  e.preventDefault();
                }
              }}
            >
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
                  if (item.disabled) {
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
                {item[displayKey]}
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
            </Link>
          ) : (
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
          )
        )}
    </TabContainer>
  );
};

export default Tab;
