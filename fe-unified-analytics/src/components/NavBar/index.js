import React from "react";
import { useSearchParams } from "react-router-dom";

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

import { useDeleteFilter, useEditFilter, useFetchFilters } from "../../api/filters";
import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { filterApiUtil } from "./helpers";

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
  const [searchParams, setSearchParams] = useSearchParams()

  const {
    data: { data: filters = [] } = {},
    isLoading: isFiltersLoading,
  } = useFetchFilters({
    ...(!!lookerFilter?.[LOOKER_FILTER_KEYS.DASHBOARD_ID] && {
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: lookerFilter?.[LOOKER_FILTER_KEYS.DASHBOARD_ID] || dashboards?.[DASHBOARD_MAP.client]
    })
  })

  const { mutateAsync: editFilter, isLoading: isEditLoading } = useEditFilter();
  const { mutateAsync: deleteFilter, isLoading: isDeleteLoading } = useDeleteFilter();

  const handleHamburgerClick = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(true);
  };

  const handleHamburgerClose = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(false);
  };

  const handleViewOptionChange = async (opt, payload) => {
    try {
      const res = await filterApiUtil({
        option: opt,
        searchParams,
        setSearchParams,
        payload,
        editFilter,
        deleteFilter
      })
      console.log({ res })
    } catch (e) {
      console.log("error in filters", e)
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
          views={filters}
          loadingStates={{
            get: isFiltersLoading,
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
