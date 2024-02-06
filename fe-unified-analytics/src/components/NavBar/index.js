import React from "react";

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
import { Icon } from "../common";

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
  const handleHamburgerClick = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(true);
  };

  const handleHamburgerClose = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(false);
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
