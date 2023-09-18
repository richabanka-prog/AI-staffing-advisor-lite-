import React from "react";

import { NavBarContainer, Title, ProfileContainer, LogoContainer } from "./styles";
// import { ua } from "../../assets/logos";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";
import Logo from "../common/Logo"

const NavBar = ({
  hierarchyData,
  lookerFilter,
  username,
  dashboards,
  supportedCurrencies,
  primaryCurrency,
  timezone,
  exchangeVisibility,
}) => {
  return (
    <NavBarContainer>
      <LogoContainer>
        {/* <img src={ua} alt="logo" /> */}
        <Logo name="ua" />
        <Title>Analytics</Title>
      </LogoContainer>
      {!!hierarchyData ? (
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
