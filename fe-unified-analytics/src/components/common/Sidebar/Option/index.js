import React, { useState } from 'react';

import { OptionContainer, Text } from "./styles";

import Icon from "../../Icon";

const Option = ({
  icon,
  hoverIcon,
  text,
  onClick
}) => {
  const [isHovering, toggleHovering] = useState(false);

  return (
    <OptionContainer
      onMouseEnter={() => toggleHovering(true)}
      onMouseLeave={() => toggleHovering(false)}
      onClick={onClick}
    >
      <Icon name={isHovering ? hoverIcon : icon} alt={icon} height="18" width="18" />
      <Text>{text}</Text>
    </OptionContainer>
  );
}

export default Option;
