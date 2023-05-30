import React, { useEffect, useMemo, useRef, useState } from "react";

import { arrowDownSolid, search, cross } from "../../../assets/icons";
import useOnClickOutside from "../../../utils/useOnClickOutside";
import {
  ApplyButton,
  ButtonsWrapper,
  CancelButton,
  Checkbox,
  CheckboxContainer,
  DropdownControl,
  DropdownMenu,
  DropdownOptions,
  DropdownSearch,
  DropdownTitle,
  DropdownWrapper,
  Option,
  SearchInput,
  TitleText,
  SearchImg,
  DropdownSubText,
} from "./styles";

const MultiSelectDropdown = ({
  options,
  title = "",
  selected,
  idKey = "id",
  valueKey = "value",
  placeholder = "Search...",
  className = "",
  onChange,
  customOptionsContainerStyle = {},
  customOptionStyle = {},
  dropdownSubtextVisible,
}) => {
  const [isDropdownActive, toggleDropdown] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState(selected);
  const [searchValue, setSearchValue] = useState("");

  const wrapperRef = useRef(null);

  const allOptionsRef = useRef(null);

  const isSomeOptionsSelected = useMemo(() => {
    if (selectedOptions.length === options.length) {
      return false;
    }

    if (selectedOptions.length === 0) {
      return false;
    }

    return true;
  }, [selectedOptions, options]);

  useEffect(() => {
    if (allOptionsRef.current) {
      if (isSomeOptionsSelected) {
        allOptionsRef.current.indeterminate = true;
      } else {
        allOptionsRef.current.indeterminate = false;
      }
    }
  }, [isSomeOptionsSelected, isDropdownActive]);

  const isAllSelected = () => {
    const allSelected = selected.some(
      (selectedOption) => selectedOption.id === ""
    );
    return allSelected;
  };

  useEffect(() => {
    const allSelected = isAllSelected();
    if (allSelected) {
      setSelectedOptions(options);
    }
  }, [options]);

  const handleOptionClick = (option) => {
    const isOptionSelected = selectedOptions.some(
      (selectedOption) => selectedOption[idKey] === option[idKey]
    );

    const selectedOption = options.find(
      (selectedOption) => selectedOption[idKey] === option[idKey]
    );

    if (isOptionSelected) {
      if (selectedOption[idKey] === "") {
        setSelectedOptions([]);
      } else {
        const updatedOptions = selectedOptions.filter(
          (selectedOption) =>
            selectedOption[idKey] !== option[idKey] &&
            selectedOption[idKey] !== ""
        );
        setSelectedOptions(updatedOptions);
      }
    } else {
      if (selectedOption[idKey] === "") {
        setSelectedOptions(options);
      } else {
        const updatedSelectedOptions = [...selectedOptions, option];
        if (
          options.length > 1 &&
          updatedSelectedOptions.length === options.length - 1
        ) {
          setSelectedOptions(options);
        } else {
          setSelectedOptions(updatedSelectedOptions);
        }
      }
    }
  };

  const handleApply = () => {
    onChange(selectedOptions);
    closeDropdown();
  };

  const handleCancel = () => {
    setSelectedOptions(selected);
    closeDropdown();
  };

  const handleInputChange = (event) => {
    setSearchValue(event.target.value);
  };

  const filteredOptions = options.filter((option) =>
    option[valueKey].toLowerCase().includes(searchValue.toLowerCase())
  );

  const closeDropdown = () => {
    toggleDropdown(false);
    setSearchValue("");
  };

  const isApplyButtonDisabled = () => selectedOptions.length === 0;

  useOnClickOutside(wrapperRef, () => {
    if (isDropdownActive) {
      closeDropdown();
    }
  });

  const isDropdownSubTextVisible = () => {
    return selected.every((option) => !!option[idKey]);
  };

  return (
    <DropdownWrapper className={className ? className : ""} ref={wrapperRef}>
      {dropdownSubtextVisible ? (
        <DropdownSubText>{title}</DropdownSubText>
      ) : null}
      <DropdownControl
        active={isDropdownActive}
        onClick={() => toggleDropdown(!isDropdownActive)}
      >
        <span>
          {selected[0][valueKey].length > 25
            ? `${selected[0][valueKey].substring(0, 25)}...`
            : `${selected[0][valueKey]} ${
                selected.length > 1 && isDropdownSubTextVisible()
                  ? `+${selected.length - 1}`
                  : ""
              }`}
        </span>
        <img src={arrowDownSolid} alt="down arrow" />
      </DropdownControl>
      {isDropdownActive && (
        <DropdownMenu className={dropdownSubtextVisible && "active-dropdown"}>
          <DropdownTitle>
            <TitleText>{title}</TitleText>
            <img src={cross} onClick={closeDropdown} alt="cross" />
          </DropdownTitle>
          <DropdownSearch>
            <SearchImg src={search} alt="search" />
            <SearchInput
              type="text"
              placeholder={placeholder}
              value={searchValue}
              onChange={handleInputChange}
            />
          </DropdownSearch>
          <DropdownOptions style={customOptionsContainerStyle}>
            {filteredOptions.map((option) => (
              <Option
                key={option[idKey]}
                style={customOptionStyle}
                onClick={() => handleOptionClick(option)}
              >
                <CheckboxContainer onClick={() => handleOptionClick(option)}>
                  <Checkbox
                    type="checkbox"
                    checked={selectedOptions.some(
                      (selectedOption) =>
                        selectedOption[idKey] === option[idKey]
                    )}
                    id={"id" + option[idKey]}
                    ref={option[idKey] === "" ? allOptionsRef : null}
                    onChange={() => handleOptionClick(option)}
                  />
                  <label id={"id" + option[idKey]} />
                  <span htmlFor={"id" + option[idKey]}>{option[valueKey]}</span>
                </CheckboxContainer>
              </Option>
            ))}
          </DropdownOptions>
          <ButtonsWrapper>
            <CancelButton onClick={handleCancel}>Cancel</CancelButton>
            <ApplyButton
              onClick={handleApply}
              className={isApplyButtonDisabled() && "disabled"}
              disabled={isApplyButtonDisabled()}
            >
              Apply
            </ApplyButton>
          </ButtonsWrapper>
        </DropdownMenu>
      )}
    </DropdownWrapper>
  );
};

export default MultiSelectDropdown;
