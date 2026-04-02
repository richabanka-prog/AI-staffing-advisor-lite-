import React, { useEffect, useRef } from "react";

import { SearchBoxContainer, SearchInput } from "./styles";

import Icon from "../Icon";

const SearchBox = ({
  placeholder,
  value,
  clearIcon = false,
  autoFocus = true,
  className,
  onChange,
  onKeyDown,
  searchBoxContainerStyle = {},
  ...props
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!!inputRef?.current && autoFocus) {
      inputRef.current?.addEventListener("focus", () => {
        setTimeout(() => {
          if (!!inputRef?.current) {
            inputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 300);
      });
    }
  }, [autoFocus]);

  return (
    <SearchBoxContainer className={className} style={searchBoxContainerStyle} {...props}>
      <Icon name="search" className="SearchImg" />
      <SearchInput
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        autoFocus={autoFocus}
      />
      {clearIcon && !!value && (
        <Icon
          name="close"
          className="ClearImg"
          width="12"
          height="12"
          style={{ cursor: "pointer" }}
          onClick={() => onChange("")}
        />
      )}
    </SearchBoxContainer>
  );
};

export default SearchBox;
