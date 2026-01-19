import React, { useMemo, useState, useRef, useEffect } from "react";

import { DropdownContainer, Button, OptionsContainer, Option, OptionsList, ButtonlabelWrapper } from "./styles";

import useOnClickOutside from "../../../utils/useOnClickOutside";
import Tooltip from "../Tooltip";
import Icon from "../Icon";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { SearchBarContainer } from "./styles";
import { SearchInput } from "./styles";

const DropdownWithSearch = ({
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
  dropdownButtonStyle = {},
  style,
  uiConfig,
  hideSearchIcon = false,
  fixedSearchBox = false,
}) => {
  const [isDropdownActive, toggleDropdown] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const wrapperRef = useRef(null);

  const displayValue = useMemo(() => {
    if (!!selected && !!options?.length) {
      return (
        options.find((option) => option[valueKey] === selected[valueKey])?.[
        valueKey
        ] || placeholder
      );
    }
    return placeholder;
  }, [selected, options, placeholder, valueKey]);

  const handleSearchInputChange = (e) => {
    setSearchValue(e.target.value);
    const filteredOptions = options.filter((option) => option[valueKey].toLowerCase().includes(e.target.value.toLowerCase()));
    setFilteredOptions(filteredOptions);
  }

  useEffect(() => {
    if (isOpen) {
      toggleDropdown(true);
    }
  }, [isOpen]);

  useEffect(() => {
   setFilteredOptions(options);
  }, [options]);

  useOnClickOutside(wrapperRef, () => {
    if (isDropdownActive) {
      toggleDropdown(false);
      onClose();
    }
  });

  return (
    <DropdownContainer
      className={className ? className : ""}
      ref={wrapperRef}
      style={style}
      showSelected={showSelected}
    >
      {showSelected && (
        <Button
          active={isDropdownActive}
          onClick={() => {
            if (isDropdownActive) {
              onClose();
            }
            toggleDropdown(!isDropdownActive);
          }}
          style={dropdownButtonStyle}
        >
          {/* <ButtonlabelWrapper></ButtonlabelWrapper> */}
          {uiConfig && uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? (
            typeof displayFormatter(displayValue) === "string" ? (
              <ButtonlabelWrapper>{displayValue}</ButtonlabelWrapper>  
            ) : (
              <ButtonlabelWrapper>{displayFormatter(displayValue)}</ButtonlabelWrapper>
            )
          ) : (
            <Tooltip text={displayValue} position="bottom">
              {typeof displayFormatter(displayValue) === "string"
                ? displayValue.length > 25
                  ? <ButtonlabelWrapper>{`${displayValue.substring(0, 25)}...`}</ButtonlabelWrapper>
                  : <ButtonlabelWrapper>{displayValue}</ButtonlabelWrapper>
                : <ButtonlabelWrapper>{displayFormatter(displayValue)}</ButtonlabelWrapper>}
            </Tooltip>
          )}
          <Icon name="arrow-down-solid" />
        </Button>
      )}
      {isDropdownActive && options?.length && (
          <OptionsContainer 
            style={customOptionsContainerStyle}
            fixedSearchBox={fixedSearchBox}
          >
          <SearchBarContainer hideIcon={hideSearchIcon}>
            {!hideSearchIcon && <Icon name="search" />}
            <SearchInput
              type="text"
              placeholder="Search"
              onChange={handleSearchInputChange}
              value={searchValue}
              />
            </SearchBarContainer>
            {
              filteredOptions.length === 0 && (
                <Option>No results found</Option>
              )
            }
            {fixedSearchBox ? (
              <OptionsList>
                {filteredOptions.map((option) => (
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
              </OptionsList>
            ) : 
            (
              filteredOptions.map((option) => (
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
              ))
            )
            }
          </OptionsContainer>
      )}
    </DropdownContainer>
  );
};

export default DropdownWithSearch;
