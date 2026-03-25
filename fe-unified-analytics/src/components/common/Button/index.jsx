import React from "react";

import { ButtonContainer } from "./styles";

import Icon from "../Icon";

const Button = ({
  text,
  icon,
  iconSize = ["10", "10"],
  ...props
}) => {
  return (
    <ButtonContainer {...props}>
      {
        !!icon && (
          <Icon name={icon} alt={icon} width={iconSize[0]} height={iconSize[1]} />
        )
      }
      {
        !!text && text
      }
    </ButtonContainer>
  );
};

export default Button;
