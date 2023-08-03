import React from 'react';

import { NavButtonContainer } from './styles'

const NavButton = ({
  img,
  activeImg,
  active,
  onClick
}) => {
  return (
    <NavButtonContainer onClick={onClick} active={active}>
      <img src={active ? activeImg : img} alt="nav" />
    </NavButtonContainer>
  );
}

export default NavButton;