import React from 'react';

import {
  ClearIconContainer,
  SearchBoxContainer,
  SearchInput
} from './styles'

import Icon from "../Icon"

const SearchBox = ({
  placeholder,
  value,
  clearIcon = false,
  className,
  onChange,
  searchBoxContainerStyle = {}
}) => {
  return (
    <SearchBoxContainer className={className} style={searchBoxContainerStyle}>
      <Icon name="search" className="SearchImg" />
      <SearchInput
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {
        (clearIcon && !!value) && (
          <ClearIconContainer onClick={() => onChange("")}>
            <Icon name="close" className="ClearImg" />
          </ClearIconContainer>
        )
      }
    </SearchBoxContainer>
  );
}

export default SearchBox;