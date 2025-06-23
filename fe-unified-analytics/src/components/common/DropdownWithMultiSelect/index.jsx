import React, { useEffect, useMemo, useRef, useState } from 'react'
import useOnClickOutside from '../../../utils/useOnClickOutside'
import Icon from '../Icon'
import { DEVICE_SIZES_PX } from '../../../constants/AppConstants'
import Tooltip from '../Tooltip'
import { CheckboxContainer, SubmitButton, OptionsContainer, DropdownContainer, Button, OptionsList, CustomTooltip } from './styles'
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
   uiConfig,
   className,
   isOpen = false,
   showSelected = true,
   placeholder = "Please select options",
   disabledTextColor = "#CBD5E0",
   ...props
   }) => {
   const [isDropdownActive, toggleDropdown] = useState(false);
   const [optionsSelected, setOptionsSelected] = useState(() => {
    if(Array.isArray(selected)) {
      return selected;
    }
    return [];
   });
   const [isSubmitButtonDisabled, setIsSubmitButtonDisabled] = useState(false);
   const [tooltipOptionId, setTooltipOptionId] = useState(null);
   const wrapperRef = useRef(null);
 
   const displayValue = useMemo(() => {
     if (selected?.length > 0) {
       return displayFormatter(selected);
     }
     return placeholder;
   }, [selected, displayFormatter, placeholder]);
 
   const handleOnChange = (option) => {
     const isSelected = optionsSelected?.find((s) => s[idKey] === option[idKey]);
     let updatedOptionsSelected = [...optionsSelected];
     if (!!isSelected) {
       updatedOptionsSelected = optionsSelected.filter((s) => s[idKey] !== option[idKey]);
       if(updatedOptionsSelected.length < minSelectionLimit) {
        setIsSubmitButtonDisabled(true);
       } else {
        setIsSubmitButtonDisabled(false);
       }
     } else {
       if(updatedOptionsSelected.length < maxSelectionLimit) {
        updatedOptionsSelected = [...optionsSelected, option];
       }
       if(updatedOptionsSelected.length >= minSelectionLimit) {
        setIsSubmitButtonDisabled(false);
       } else {
        setIsSubmitButtonDisabled(true);
       }
     }
     onChange(updatedOptionsSelected);
     setOptionsSelected(updatedOptionsSelected);
   };
 
   const isOptionDisabled = (option) => {
     const isSelected = selected?.find((s) => s[idKey] === option[idKey]);
     return selected?.length >= maxSelectionLimit && !isSelected;
   };
 
   const handleDone = () => {
     if (!isSubmitButtonDisabled) {
       onSubmit?.(selected);
       toggleDropdown(false);
       onClose();
     }
   };

   useOnClickOutside(wrapperRef, () => {
      toggleDropdown(false);
      onClose();
    });
  
    useEffect(() => {
      if (isOpen) toggleDropdown(true);
    }, [isOpen]);

    useEffect(() => {
      if (Array.isArray(selected)) {
        setOptionsSelected(selected);
        setIsSubmitButtonDisabled(selected.length < minSelectionLimit);
      }
    }, [selected]);
  

  return (
    <DropdownContainer
      className={className ? className : ""}
      ref={wrapperRef}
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
        <OptionsContainer style={{...customOptionsContainerStyle}}>
          <OptionsList>
            {options.map((option) => (
              <CheckboxContainer
                key={JSON.stringify(option)}
                optionDisabled={isOptionDisabled(option)}
                onMouseEnter={() => setTooltipOptionId(option[idKey])}
                onMouseLeave={() => setTooltipOptionId(null)}
              >
                <Checkbox
                  key={option[idKey]}
                  id={option[idKey]}
                  label={option[displayKey]}
                  checked={
                    !!optionsSelected?.find((s) => s[idKey] === option[idKey])
                  }
                  disabled={isOptionDisabled(option)}
                  onChange={() => handleOnChange(option)}
                  customCheckboxContainerStyle={customOptionStyle}
                  disabledTextColor={disabledTextColor}
                />
                {tooltipOptionId === option[idKey] &&
                  isOptionDisabled(option) && (
                    <CustomTooltip text={option[displayKey]} position="bottom">
                      {isOptionDisabled(option) &&
                        `You can select a maximum of ${maxSelectionLimit} metrics`}
                    </CustomTooltip>
                  )}
              </CheckboxContainer>
            ))}
          </OptionsList>
          <SubmitButton onClick={handleDone} disabled={isSubmitButtonDisabled}>
            Done
          </SubmitButton>
        </OptionsContainer>
      )}
    </DropdownContainer>
  );
}

export default DropdownWithMultiSelect