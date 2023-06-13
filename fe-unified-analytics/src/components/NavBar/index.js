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
}) => {
  return (
    <NavBarContainer>
      <LogoContainer>
        {/* <FaBars onClick={onMenuClick} /> */}
        <img src={analytics} alt="logo" />
      </LogoContainer>
      <NavBarFilter
        hierarchyData={hierarchyData}
        lookerFilter={lookerFilter}
        // updateLookerFilter={updateLookerFilter}
        dashboards={dashboards}
        setIsFilterUpdated={setIsFilterUpdated}
      />
      <ProfileContainer>
        <ProfileLogo
          username={username}
          lookerFilter={lookerFilter}
          setLookerFilter={setLookerFilter}
          supportedCurrencies={supportedCurrencies}
        />
      </ProfileContainer>
    </NavBarContainer>
  );
};

export default NavBar;
