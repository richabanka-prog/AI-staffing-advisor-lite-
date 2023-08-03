import React from "react";

import { NavBarContainer, Title, ProfileContainer, LogoContainer } from "./styles";
import { ua } from "../../assets/logos";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";

const NavBar = ({
  hierarchyData,
  lookerFilter,
  username,
  dashboards,
  setIsFilterUpdated,
  setLookerFilter,
  supportedCurrencies,
  primaryCurrency,
  timezone,
  onCurrencyChange
}) => {
  return (
    <NavBarContainer>
      <LogoContainer>
        <img src={ua} alt="logo" />
        <Title>Analytics</Title>
      </LogoContainer>
      {!!hierarchyData ? (
        <NavBarFilter
          hierarchyData={hierarchyData}
          lookerFilter={lookerFilter}
          dashboards={dashboards}
          setIsFilterUpdated={setIsFilterUpdated}
        />
      ) : null}
      {!!username ? (
        <ProfileContainer>
          <ProfileLogo
            username={username}
            lookerFilter={lookerFilter}
            setLookerFilter={setLookerFilter}
            supportedCurrencies={supportedCurrencies}
            primaryCurrency={primaryCurrency}
            timezone={timezone}
            onCurrencyChange={onCurrencyChange}
          />
        </ProfileContainer>
      ) : null}
    </NavBarContainer>
  );
};

export default NavBar;
