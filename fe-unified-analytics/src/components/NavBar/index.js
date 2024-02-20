import React, { useState } from "react";

import {
  NavBarContainer,
  Title,
  ProfileContainer,
  LogoContainer,
  HamburgerMenuContainer,
} from "./styles";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";
import Logo from "../common/Logo";
import Icon from "../common/Icon";
import SelectView from "../SelectView";

import { useDeleteView, useEditView, useFetchViews } from "../../api/views";

const VIEWS = [
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Uber monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  },
  {
    name: "Amazon monthly report",
    selections: ["Uber clients", "Uber eats", "Australia", "All job groups"]
  }
]

const NavBar = ({
  hierarchyData,
  lookerFilter,
  username,
  dashboards,
  supportedCurrencies,
  primaryCurrency,
  timezone,
  exchangeVisibility,
  setIsHamburgerMenuOpen,
  isHamburgerMenuOpen,
  isNavbarFilterVisible
}) => {
  const {
    data: { data: views = VIEWS } = {},
    isLoading: isViewsLoading,
  } = useFetchViews()

  const { mutateAsync: editView, isLoading: isEditLoading } = useEditView();
  const { mutateAsync: deleteView, isLoading: isDeleteLoading } = useDeleteView();

  const handleHamburgerClick = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(true);
  };

  const handleHamburgerClose = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(false);
  };

  const handleViewOptionChange = async (opt, changed) => {
    switch (opt) {
      case "select":
        console.log("select")
        // setSearchParams({
        //   ...Object.fromEntries([...searchParams]),
        //   [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
        //   [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
        //   [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
        //   [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
        // });
        break

      case "edit":
        console.log("edit", opt, changed)
        try {
          const { data } = await editView(changed);
          console.log({ data })
        } catch (error) {
          const { message } = error;
          console.error("Error when editing view", message)
        }
        break
      case "delete":
        console.log("delete")
        try {
          const { data } = await deleteView(changed);
          console.log({ data })
        } catch (error) {
          const { message } = error;
          console.error("Error when deleting view", message)
        }
        break

      default:
        console.log("default")
        break
    }
  }

  return (
    <NavBarContainer>
      <LogoContainer>
        <HamburgerMenuContainer>
          {!isHamburgerMenuOpen && (
            <Icon
              name="hamburger"
              alt="hamburger"
              onClick={handleHamburgerClick}
            />
          )}
          {isHamburgerMenuOpen && (
            <Icon
              name="hamburger-close"
              alt="hamburger-close"
              onClick={handleHamburgerClose}
            />
          )}
        </HamburgerMenuContainer>
        <Logo name="ua" />
        <Title>Analytics</Title>
        <SelectView
          views={views}
          loadingStates={{
            get: isViewsLoading,
            edit: isEditLoading,
            delete: isDeleteLoading
          }}
          onOptionChange={handleViewOptionChange}
        />
      </LogoContainer>
      {!!isNavbarFilterVisible ? (
        <NavBarFilter
          hierarchyData={hierarchyData}
          lookerFilter={lookerFilter}
          dashboards={dashboards}
          exchangeVisibility={exchangeVisibility}
        />
      ) : null}
      {!!username ? (
        <ProfileContainer>
          <ProfileLogo
            username={username}
            lookerFilter={lookerFilter}
            supportedCurrencies={supportedCurrencies}
            primaryCurrency={primaryCurrency}
            timezone={timezone}
          />
        </ProfileContainer>
      ) : null}
    </NavBarContainer>
  );
};

export default NavBar;
