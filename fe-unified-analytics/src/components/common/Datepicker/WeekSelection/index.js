import React, { useEffect, useRef, useState } from "react";
import { compareDesc } from "date-fns";

import useOnClickOutside from "../../../../utils/useOnClickOutside";
import {
  CheckboxContainer,
  Options,
  EmptySearchResult,
  WeekSelectionContainer,
  Body,
  Footer,
  Submit,
  TextContainer,
  Title,
  Text
} from "./styles";

import Checkbox from '../../Checkbox'
import Tooltip from "../../Tooltip";


const WeekSelection = ({
  options,
  selected,
  idKey = "id",
  displayKey = "name",
  valueKey = "value",
  className = "",
  onSubmit,
  onClose,
  ...props
}) => {
  const [selectedOptions, setSelectedOptions] = useState([]);

  const wrapperRef = useRef(null);

  const handleOnChange = (option) => {
    const doesExist = selectedOptions.find(item => item[idKey] === option[idKey])
    if (!!doesExist) {
      setSelectedOptions(so => so.filter(item => item[idKey] !== option[idKey]))
    } else {
      const sorted = [...selectedOptions, option].sort((a, b) => compareDesc(a[idKey], b[idKey]))
      setSelectedOptions(sorted)
    }
  }

  const handleSubmit = () => {
    const all = selectedOptions.find(item => item.name === "All")
    if (!!all) {
      onSubmit(options.filter(item => item.name !== "All"))
    } else {
      onSubmit(selectedOptions);
    }
  }

  const isDisabled = (option) => {
    if (!selectedOptions?.length) return false
    const isSelected = selectedOptions.find(item => item[idKey] === option[idKey])
    if (!!isSelected) return false
    const first = options.findIndex(item => item[idKey] === selectedOptions[0][idKey])
    const last = options.findIndex(item => item[idKey] === selectedOptions.at(-1)[idKey])
    const current = options.findIndex(item => item[idKey] === option[idKey])
    return !(current === (first - 1) || current === (last + 1))
  }

  useEffect(() => {
    if (!!options?.length) {
      if (selected?.find(item => item.name === "All")) {
        setSelectedOptions(options)
      } else {
        setSelectedOptions(selected || [])
      }
    }
  }, [selected, options]);

  useEffect(() => {
    if (options?.find(item => item.name === "All")) {
      if (!selectedOptions?.find(item => item.name === "All") && selectedOptions.length === options.length - 1) {
        setSelectedOptions(options)
      } else if (selectedOptions?.find(item => item.name === "All") && selectedOptions.length === options.length - 1) {
        setSelectedOptions(so => so.filter(item => item[displayKey] !== "All"))
      }
    }
  }, [selectedOptions, options])

  useOnClickOutside(wrapperRef, () => {
    onClose()
  });

  return (
    <WeekSelectionContainer className={className ? className : ""} ref={wrapperRef} {...props}>
      <Body>
        <Options>
          {options.length > 0 ? (
            options.map((option, index) => (
              <Tooltip
                key={JSON.stringify(option)}
                text={isDisabled(option) ? "Select adjacent weeks" : ""}
                position={index === 0 ? "bottom" : "top"}
              >
                <CheckboxContainer disabled={isDisabled(option)} onClick={() => {
                  if (!isDisabled(option)) {
                    handleOnChange(option)
                  }
                }}>
                  <Checkbox
                    key={option[idKey]}
                    id={option[idKey]}
                    disabled={isDisabled(option)}
                    checked={!!selectedOptions?.find(s => s[idKey] === option[idKey])}
                    onChange={(e) => {
                      if (!isDisabled(option)) {
                        handleOnChange(option)
                      }
                    }}
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                  />
                  <TextContainer>
                    <Title>{`Week ${option?.weekNumber || ""} ${!!option?.current ? " (Current)" : ""}`}</Title>
                    <Text>{option?.display || ""}</Text>
                  </TextContainer>
                </CheckboxContainer>
              </Tooltip>
            ))
          ) : (
            <EmptySearchResult>No results found</EmptySearchResult>
          )}
        </Options>
      </Body>
      <Footer disabled={!selectedOptions.length} onClick={!!selectedOptions.length ? handleSubmit : null}>
        <Tooltip text={!selectedOptions.length ? "Select atleast 1 option" : ""}>
          <Submit>DONE</Submit>
        </Tooltip>
      </Footer>
    </WeekSelectionContainer>
  );
};

export default WeekSelection;
