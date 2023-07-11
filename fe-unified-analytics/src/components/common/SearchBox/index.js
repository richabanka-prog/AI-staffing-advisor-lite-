import React from 'react';

import {
  SearchBoxContainer,
  SearchImg,
  SearchInput
} from './styles'

import { search } from "../../../assets/icons";

const SearchBox = ({
  placeholder,
  value,
  onChange
}) => {
  return (
    <SearchBoxContainer>
      <SearchImg src={search} alt="search" />
      <SearchInput
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </SearchBoxContainer>
  );
}

export default SearchBox;