import React, { useMemo, useState, useRef, useEffect } from "react";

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
  showSelected = true,
  isOpen = false,
  onChange,
  onClose = () => { },
  displayFormatter = (value) => value,
  customOptionsContainerStyle = {},
  customOptionStyle = {},
}) => {
  const [isDropdownActive, toggleDropdown] = useState(false);
  const wrapperRef = useRef(null);

  const displayValue = useMemo(() => {
    if (!!selected) {
      console.log({ options, selected })
      return options.find((option) => option[valueKey] === selected[valueKey])[
        valueKey
      ];
    }
    return placeholder;
  }, [selected, options, placeholder, valueKey]);

  useEffect(() => {
    if (isOpen) {
      toggleDropdown(true)
    }
  }, [isOpen])

  useOnClickOutside(wrapperRef, () => {
    if (isDropdownActive) {
      toggleDropdown(false);
      onClose()
    }
  });

  return (
    <DropdownContainer className={className ? className : ""} ref={wrapperRef}>
      {
        showSelected && (
          <Button
            active={isDropdownActive}
            onClick={() => {
              if (isDropdownActive) {
                onClose()
              }
              toggleDropdown(!isDropdownActive)
            }}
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
        )
      }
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
