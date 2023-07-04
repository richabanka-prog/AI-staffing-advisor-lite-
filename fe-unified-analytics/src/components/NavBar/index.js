import React from "react";

import { analytics } from "../../assets/logos";

import { NavBarContainer, LogoContainer, ProfileContainer } from "./styles";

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
}) => {
  return (
    <NavBarContainer>
      <LogoContainer>
        {/* <FaBars onClick={onMenuClick} /> */}
        <img src={analytics} alt="logo" />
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
          />
        </ProfileContainer>
      ) : null}
    </NavBarContainer>
  );
};

export default NavBar;
