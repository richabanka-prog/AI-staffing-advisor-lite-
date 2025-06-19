import React, { useEffect, useMemo, useRef, useState } from 'react'
import { DropdownContainer, Button, OptionsContainer, Option } from '../Dropdown/styles'
import useOnClickOutside from '../../../utils/useOnClickOutside'
import Tooltip from '../Tooltip'
import Icon from '../Icon'
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants'
import { CheckboxContainer } from './styles'
import Checkbox from '../Checkbox'

const DropdownWithMultiSelect = ({
   options,
   selected,
   onClose = () => {},
   onSubmit,
   onChange,
   maxSelectionLimit = 1,
   minSelectionLimit = 1,
   idKey = "id",
   displayKey = "display",
   valueKey = "value",
   dropdownButtonStyle,
   customOptionsContainerStyle,
   customOptionStyle,
   displayFormatter = (value) => value,
   style,
   uiConfig,
   className,
   isOpen = false,
   showSelected = true,
   placeholder = "Please select options",
   ...props
}) => {
   const [isDropdownActive, toggleDropdown] = useState(false);
   const wrapperRef = useRef(null);

   useOnClickOutside(wrapperRef, () => {
      onClose();
   });

   const displayValue = useMemo(() => {
      if (!!selected && Array.isArray(selected) && selected.length > 0) {
         return displayFormatter(selected);
      }
      return placeholder;
   }, [selected, displayFormatter, placeholder]);

   const handleOnChange = (option) => {
      if (!onChange) return;
      
      let newSelected = [];
      
      if (!selected || !Array.isArray(selected)) {
         newSelected = [option];
      } else {
         const isSelected = selected.find(s => s[idKey] === option[idKey]);
         
         if (isSelected) {
            if (selected.length > minSelectionLimit) {
               newSelected = selected.filter(s => s[idKey] !== option[idKey]);
            } else {
               newSelected = selected;
            }
         } else {
            if (selected.length < maxSelectionLimit) {
               newSelected = [...selected, option];
            } else {
               newSelected = [...selected.slice(1), option];
            }
         }
      }
      
      onChange(newSelected);
   };
   
   useEffect(() => {
      if (isOpen) {
         toggleDropdown(true);
      }
   }, [isOpen]);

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
          {uiConfig && uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? (
            typeof displayFormatter(displayValue) === "string" ? (
              displayValue
            ) : (
              displayFormatter(displayValue)
            )
          ) : (
            <Tooltip text={displayValue} position="bottom">
              {typeof displayFormatter(displayValue) === "string"
                ? displayValue.length > 25
                  ? `${displayValue.substring(0, 25)}...`
                  : displayValue
                : displayFormatter(displayValue)}
            </Tooltip>
          )}
          <Icon name="arrow-down-solid" />
        </Button>
      )}
      {isDropdownActive && options?.length && (
        <OptionsContainer style={customOptionsContainerStyle}>
          {options.map((option) => (
            <CheckboxContainer key={JSON.stringify(option)}>
              <Checkbox
                key={option[idKey]}
                id={option[idKey]}
                label={option[displayKey]}
                checked={!!selected?.find(s => s[idKey] === option[idKey])}
                onChange={() => handleOnChange(option)}
                customCheckboxContainerStyle={customOptionStyle}
            />
          </CheckboxContainer>
          ))}
        </OptionsContainer>
      )}
    </DropdownContainer>
  );
}

export default DropdownWithMultiSelect