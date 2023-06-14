import React from "react";

import { analytics } from "../../assets/logos";

import { NavBarContainer, LogoContainer, ProfileContainer } from "./styles";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";

const NavBar = ({
  onMenuClick,
  hierarchyData,
  lookerFilter,
  updateLookerFilter,
  username,
  dashboards,
  setIsFilterUpdated,
  setLookerFilter,
  supportedCurrencies,
  primaryCurrency,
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
          // updateLookerFilter={updateLookerFilter}
          dashboards={dashboards}
          setIsFilterUpdated={setIsFilterUpdated}
        />
      ) : null}
      <ProfileContainer>
        <ProfileLogo
          username={username}
          lookerFilter={lookerFilter}
          setLookerFilter={setLookerFilter}
          supportedCurrencies={supportedCurrencies}
          primaryCurrency={primaryCurrency}
        />
      </ProfileContainer>
    </NavBarContainer>
  );
};

export default NavBar;
