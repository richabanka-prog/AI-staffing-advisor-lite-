import React from 'react';

import { NavButtonContainer } from './styles'
import Tooltip from '../Tooltip';

const NavButton = ({
  img,
  activeImg,
  active,
  title,
  onClick
}) => {
  return (

    <NavButtonContainer onClick={onClick} active={active}>
      <Tooltip text={title}>
        <img src={active ? activeImg : img} alt="nav" />
      </Tooltip>
    </NavButtonContainer>
  );
}

export default NavButton;