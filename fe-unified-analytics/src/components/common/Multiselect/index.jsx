import React, { useEffect, useMemo, useRef, useState } from "react";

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
  Title,
  Banner,
} from "./styles";

import Icon from "../Icon";
import Checkbox from "../Checkbox";
import Tooltip from "../Tooltip";

import { PUBLISHER_FILTERS } from "../../../constants/AppConstants";

const MultiSelect = ({
  options,
  title = "",
  selected,
  idKey = "id",
  displayKey = "name",
  valueKey = "value",
  className = "",
  max,
  showSelectedAtTop = false,
  onSubmit,
  onClose,
  ...props
}) => {
  const [selectedOptions, setSelectedOptions] = useState([]);

  const wrapperRef = useRef(null);

  const sortedOptions = useMemo(() => {
    if (!!showSelectedAtTop) {
      const selectedOptions = options.filter((item) =>
        selected.find((s) => s[idKey] === item[idKey])
      );
      const unselectedOptions = options.filter(
        (item) => !selected.find((s) => s[idKey] === item[idKey])
      );
      return [...selectedOptions, ...unselectedOptions];
    }
    return options;
  }, [options, selected, showSelectedAtTop]);

  const handleOnChange = (option) => {
    if (option[displayKey] === "All") {
      const doesExist = selectedOptions.find((item) => item[displayKey] === option[displayKey]);
      if (!!doesExist) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions(sortedOptions);
      }
    } else {
      const doesExist = selectedOptions.find((item) => item[idKey] === option[idKey]);
      if (!!doesExist) {
        setSelectedOptions((so) => so.filter((item) => item[idKey] !== option[idKey]));
      } else {
        setSelectedOptions((so) => [...so, option]);
      }
    }
  };

  const handleSubmit = () => {
    const all = selectedOptions.find((item) => item.name === "All");
    if (!!all) {
      onSubmit(options.filter((item) => item.name !== "All"));
    } else {
      onSubmit(selectedOptions);
    }
  };

  useEffect(() => {
    if (selected?.find((item) => item.name === "All")) {
      setSelectedOptions(options);
    } else {
      setSelectedOptions(selected || []);
    }
  }, [JSON.stringify(selected)]);

  useEffect(() => {
    if (sortedOptions?.find((item) => item.name === "All")) {
      if (
        !selectedOptions?.find((item) => item.name === "All") &&
        selectedOptions.length === sortedOptions.length - 1
      ) {
        setSelectedOptions(sortedOptions);
      } else if (
        selectedOptions?.find((item) => item.name === "All") &&
        selectedOptions.length === sortedOptions.length - 1
      ) {
        setSelectedOptions((so) => so.filter((item) => item[displayKey] !== "All"));
      }
    }
  }, [selectedOptions, sortedOptions]);

  useOnClickOutside(wrapperRef, () => {
    onClose();
  });

  return (
    <MultiselectContainer className={className ? className : ""} ref={wrapperRef} {...props}>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" className="Close_Icon" onClick={onClose} />
      </Header>
      <Body>
        <Options isPublisher={PUBLISHER_FILTERS.includes(title)}>
          {sortedOptions?.length > 0 ? (
            sortedOptions.map((option) => (
              <CheckboxContainer key={JSON.stringify(option)}>
                <Checkbox
                  key={option[idKey]}
                  id={option[idKey]}
                  label={option[displayKey]}
                  disabled={
                    max &&
                    selectedOptions.length >= max &&
                    !selectedOptions.find((s) => s[idKey] === option[idKey])
                  }
                  checked={!!selectedOptions?.find((s) => s[idKey] === option[idKey])}
                  onChange={() => handleOnChange(option)}
                />
              </CheckboxContainer>
            ))
          ) : (
            <EmptySearchResult>No results found</EmptySearchResult>
          )}
        </Options>
      </Body>
      {PUBLISHER_FILTERS.includes(title) && (
        <Banner>
          <strong>Note</strong> : Sponsored job count will not be impacted with this filter
        </Banner>
      )}
      <Footer
        disabled={!selectedOptions.length}
        onClick={!!selectedOptions.length ? handleSubmit : null}
      >
        <Tooltip text={!selectedOptions.length ? "Select atleast 1 option" : ""}>
          <Submit>DONE</Submit>
        </Tooltip>
      </Footer>
    </MultiselectContainer>
  );
};

export default MultiSelect;
