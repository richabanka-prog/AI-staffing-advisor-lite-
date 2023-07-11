import React, { useState } from 'react';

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

const SearchFilter = ({
  options,
  placeholder,
  idKey,
  valueKey,
  className
}) => {
  const [searchValue, setSearchValue] = useState("")

  const handleInputChange = (input) => {
    setSearchValue(input)
  }

  const handleOptionClick = () => {

  }

  return (
    <SearchFilterContainer className={className}>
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