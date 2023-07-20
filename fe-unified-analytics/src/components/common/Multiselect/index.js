import React, { useCallback, useEffect, useRef, useState } from "react";

import { arrowDownSolid, search, cross } from "../../../assets/icons";
import useOnClickOutside from "../../../utils/useOnClickOutside";
import {
  CheckboxContainer,
  Options,
  EmptySearchResult,
  MultiselectContainer,
  Body,
  Footer,
  Submit,
  Header,
  Title
} from "./styles";

import Icon from '../Icon'
import Checkbox from '../Checkbox'
import Tooltip from "../Tooltip";

const MultiSelect = ({
  options,
  title = "",
  selected,
  idKey = "id",
  valueKey = "name",
  className = "",
  onSubmit,
  isMultiple = false,
  onClose,
  ...props
}) => {
  const [selectedOptions, setSelectedOptions] = useState([]);

  const wrapperRef = useRef(null);

  const handleOnChange = (option) => {
    const doesExist = selectedOptions.find(item => item[idKey] === option[idKey])
    if (!!doesExist) {
      setSelectedOptions(so => so.filter(item => item[idKey] !== option[idKey]))
    }
    setSelectedOptions(so => [...so, option])
  }

  useEffect(() => {
    setSelectedOptions(selected)
  }, [selected]);

  const handleSubmit = () => {
    onSubmit(selectedOptions);
  };

  useOnClickOutside(wrapperRef, () => {
    onClose()
  });


  return (
    <MultiselectContainer className={className ? className : ""} ref={wrapperRef} {...props}>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" width="16" height="16" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      <Body>
        <Options>
          {options.length > 0 ? (
            options.map((option) => (
              <CheckboxContainer key={JSON.stringify(option)}>
                <Checkbox
                  key={option[idKey]}
                  id={option[idKey]}
                  label={option[valueKey]}
                  checked={!!selectedOptions.find(s => s[idKey] === option[idKey] && s[valueKey] === option[valueKey])}
                  onChange={() => handleOnChange(option)}
                />
              </CheckboxContainer>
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
    </MultiselectContainer>
  );
};

export default MultiSelect;
