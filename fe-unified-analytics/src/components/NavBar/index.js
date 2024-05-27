import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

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

import { useDeleteFilter, useEditFilter } from "../../api/filters";
import { filterApiUtil } from "./helpers";
import Mixpanel from "../../services/MixPanel";
import { getScreenName } from "../../utils/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const NavBar = ({
  // hierarchyData,
  // lookerFilter,
  // username,
  // dashboards,
  // supportedCurrencies,
  // primaryCurrency,
  // timezone,
  // exchangeVisibility,
  setIsHamburgerMenuOpen,
  isHamburgerMenuOpen,
  isNavbarFilterVisible,
  // filters,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate();

  const { dashboards } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
  })))

  const { mutateAsync: editFilter, isLoading: isEditLoading } = useEditFilter();
  const { mutateAsync: deleteFilter, isLoading: isDeleteLoading } =
    useDeleteFilter();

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
      await filterApiUtil({
        option: opt,
        searchParams,
        setSearchParams,
        payload,
        editFilter,
        deleteFilter,
        dashboards,
        navigate,
      });
      Mixpanel.trackEvent("Saved View Selected", {
        "Screen name": getScreenName(),
      });
    } catch (e) {
      console.log("error in filters", e);
    }
  };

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
        {!!isNavbarFilterVisible ? (
          <NavBarFilter
            // hierarchyData={hierarchyData}
            // lookerFilter={lookerFilter}
            // dashboards={dashboards}
            // exchangeVisibility={exchangeVisibility}
            // views={filters}
            loadingStates={{
              edit: isEditLoading,
              delete: isDeleteLoading,
            }}
            onFilterChange={handleViewOptionChange}
          />
        ) : null}
      </LogoContainer>
      <ProfileContainer>
        <ProfileLogo
        // username={username}
        // lookerFilter={lookerFilter}
        // supportedCurrencies={supportedCurrencies}
        // exchangeVisibility={exchangeVisibility}
        // primaryCurrency={primaryCurrency}
        // timezone={timezone}
        />
      </ProfileContainer>
    </NavBarContainer>
  );
};

export default NavBar;
