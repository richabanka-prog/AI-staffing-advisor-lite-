import React from 'react';

import {
  SearchBoxContainer,
  SearchInput
} from './styles'

import Icon from "../Icon"

const SearchBox = ({
  placeholder,
  value,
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
    </SearchBoxContainer>
  );
}

export default SearchBox;