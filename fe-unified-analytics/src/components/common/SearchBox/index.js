import React from 'react';

import {
  SearchBoxContainer,
  SearchImg,
  SearchInput
} from './styles'

import Icon from "../Icon"
// import { search } from "../../../assets/icons";

const SearchBox = ({
  placeholder,
  value,
  onChange
}) => {
  return (
    <SearchBoxContainer>
      {/* <SearchImg src={search} alt="search" /> */}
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