import React from "react";
import { FaBars } from "react-icons/fa";

import { analytics } from "../../assets/logos";

import { NavBarContainer, LogoContainer, ProfileContainer } from "./styles";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";

const NavBar = ({
  onMenuClick,
  hierarchyData,
  updateLookerFilter,
  username,
}) => {
  return (
    <NavBarContainer>
      <LogoContainer>
        <FaBars onClick={onMenuClick} />
        <img src={analytics} alt="logo" />
      </LogoContainer>
      <NavBarFilter
        hierarchyData={hierarchyData}
        updateLookerFilter={updateLookerFilter}
      />
      <ProfileContainer>
        <ProfileLogo username={username} />
      </ProfileContainer>
    </NavBarContainer>
  );
};

export default NavBar;
