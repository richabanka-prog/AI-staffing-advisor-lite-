import React, { useMemo, useState, useRef } from "react";

import { arrowDownSolid } from "../../../assets/icons";

import { DropdownContainer, Button, OptionsContainer, Option } from "./styles";

import useOnClickOutside from "../../../utils/useOnClickOutside";
import Tooltip from "../Tooltip";

const Dropdown = ({
  options,
  selected,
  idKey = "id",
  valueKey = "value",
  placeholder = "Please select an option",
  className = "",
  onChange,
  displayFormatter = (value) => value,
  customOptionsContainerStyle = {},
  customOptionStyle = {},
}) => {
  const [isDropdownActive, toggleDropdown] = useState(false);
  const wrapperRef = useRef(null);

  const displayValue = useMemo(() => {
    if (!!selected) {
      return options.find((option) => option[valueKey] === selected[valueKey])[
        valueKey
      ];
    }
    return placeholder;
  }, [selected, options, placeholder, valueKey]);

  useOnClickOutside(wrapperRef, () => {
    if (isDropdownActive) {
      toggleDropdown(false);
    }
  });

  console.log(
    `options,
  selected,
  idKey,
  valueKey,
  placeholder,
  className,
  onChange,
  displayFormatter,
  customOptionsContainerStyle,
  customOptionStyle`,
    options,
    selected,
    idKey,
    valueKey,
    placeholder,
    className,
    onChange,
    displayFormatter,
    customOptionsContainerStyle,
    customOptionStyle
  );

  return (
    <DropdownContainer className={className ? className : ""} ref={wrapperRef}>
      <Button
        active={isDropdownActive}
        onClick={() => toggleDropdown(!isDropdownActive)}
      >
        <Tooltip text={displayValue} position="bottom">
          {typeof displayFormatter(displayValue) === "string"
            ? displayValue.length > 25
              ? `${displayValue.substring(0, 25)}...`
              : displayValue
            : displayFormatter(displayValue)}
        </Tooltip>
        <img src={arrowDownSolid} alt="down arrow" />
      </Button>
      {isDropdownActive && (
        <OptionsContainer style={customOptionsContainerStyle}>
          {options.map((option) => (
            <Option
              key={option[idKey]}
              style={customOptionStyle}
              onClick={() => {
                onChange(option);
                toggleDropdown(false);
              }}
            >
              {option[valueKey]}
            </Option>
          ))}
        </OptionsContainer>
      )}
    </DropdownContainer>
  );
};

export default Dropdown;
