import { useState } from "react";
import { Link } from "react-router-dom";

import {
  TabListContainer,
  TabList,
  TabListItem,
  TabListItemTitleContainer,
  IconContainer,
  InfoContainer,
  Arrow,
} from "./styles";

import BottomModal from "../../../components/common/BottomModal";

const TabMobile = ({
  isOpen,
  onClose
}) => {
  const [isInfoHovering, toggleHovering] = useState(false);
  const [hoverId, setHoverId] = useState("")

  return (
    <BottomModal
      isOpen={isOpen}
      onClose={onClose}
      style={{ height: "auto" }}
    >
      <TabListContainer>
        <TabList>
          {tabOptions.map((tabOption) => (
            <Link
              to={{
                pathname: tabOption.redirect,
                search: new URLSearchParams(
                  Object.fromEntries([...searchParams])
                ).toString(),
              }}
              key={JSON.stringify(tabOption)}
              onClick={(e) => {
                if (tabOption?.disabled) {
                  e.preventDefault();
                }
              }}
              style={{ textDecoration: "none" }}
            >
              <TabListItem
                isSelected={selectedTab === tabOption.title}
                isDisabled={!!tabOption.disabled}
                onClick={() => {
                  setSelectedTab(tabOption.title);
                  setIsTabDropdownOpen(false);
                }}
              >
                <TabListItemTitleContainer>
                  <span>{tabOption.title}</span>
                  {!!tabOption.disabled && (
                    <IconContainer
                      onClick={() => {
                        toggleHovering(true);
                        setHoverId(tabOption.title);
                      }}
                      onMouseLeave={() => {
                        setHoverId(tabOption.title);
                        toggleHovering(false);
                      }}
                    >
                      <Icon name="info" style={{ marginLeft: "0.25rem" }} />
                      {isInfoHovering && hoverId === tabOption.title && (
                        <>
                          <InfoContainer>
                            {tabOption.disabledText}
                          </InfoContainer>
                          <Arrow />
                        </>
                      )}
                    </IconContainer>
                  )}
                </TabListItemTitleContainer>
                {selectedTab === tabOption.title && (
                  <Icon name="checked-blue" />
                )}
              </TabListItem>
            </Link>
          ))}
        </TabList>
      </TabListContainer>
    </BottomModal>
  );
}

export default TabMobile;
