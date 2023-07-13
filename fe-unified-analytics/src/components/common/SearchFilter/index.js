import React, { useRef, useState } from 'react';

import {
  SearchFilterContainer,
  DropdownSearch,
  SearchInput,
  SearchImg,
  DropdownOptions,
  Option,
  OptionText,
  EmptySearchResult
} from './styles'

import { search } from "../../../assets/icons";
import useOnClickOutside from '../../../utils/useOnClickOutside';

const SearchFilter = ({
  options,
  placeholder,
  idKey,
  valueKey,
  className,
  onSelect,
  onClose
}) => {
  const [searchValue, setSearchValue] = useState("")
  const wrapperRef = useRef(null)

  const handleInputChange = (input) => {
    setSearchValue(input)
  }

  const handleOptionClick = (option) => {
    onSelect(option)
  }

  useOnClickOutside(wrapperRef, () => {
    onClose();
  });

  return (
    <SearchFilterContainer className={className} ref={wrapperRef}>
      <DropdownSearch>
        <SearchImg src={search} alt="search" />
        <SearchInput
          type="text"
          placeholder={placeholder}
          value={searchValue}
          onChange={handleInputChange}
        />
      </DropdownSearch>
      <DropdownOptions>
        {options.length > 0 ? (
          options.map((option) => (
            <Option
              key={option[idKey]}
              onClick={() => handleOptionClick(option)}
            >
              <OptionText>{option[valueKey]}</OptionText>
            </Option>
          ))
        ) : (
          <EmptySearchResult>No results found</EmptySearchResult>
        )}
      </DropdownOptions>
    </SearchFilterContainer>
  );
}

export default SearchFilter;