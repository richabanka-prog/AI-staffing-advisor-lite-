import React from "react";

import { NavButtonContainer } from "./styles";
import Tooltip from "../Tooltip";
import Icon from "../Icon";

const NavButton = ({
  img,
  activeImg,
  active,
  title,
  onClick,
  style = {},
  className = "",
}) => {
  return (
    <NavButtonContainer onClick={onClick} className={className} style={style}>
      <Tooltip text={title}>
        <Icon name={active ? activeImg : img} alt="nav" />
      </Tooltip>
    </NavButtonContainer>
  );
};

export default NavButton;
