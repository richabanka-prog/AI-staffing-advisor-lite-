import React from "react";

import { CheckboxContainer, Label } from "./styles";

const Checkbox = ({
  id,
  label,
  checked,
  onChange,
  onClick,
  disabled,
  isPreSelected = false,
  customCheckboxContainerStyle,
  disabledTextColor = "#676b6f",
}) => {
  return (
    <CheckboxContainer
      style={customCheckboxContainerStyle}
      isPreSelected={isPreSelected}
      htmlFor={id}
      onClick={(e) => {
        if (onClick) onClick(e);
      }}
    >
      <input type="checkbox" checked={checked} id={id} disabled={disabled} onChange={onChange} />
      <Label htmlFor={id} disabled={disabled} />
      {label && (
        <span style={{ color: disabled ? disabledTextColor : "inherit" }} htmlFor={id}>
          {label}
        </span>
      )}
    </CheckboxContainer>
  );
};

export default Checkbox;
