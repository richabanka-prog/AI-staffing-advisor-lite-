import React, { useMemo, useRef, useState } from 'react';

import {
  SearchFilterContainer,
  DropdownSearch,
  SearchInput,
  DropdownOptions,
  Option,
  OptionText,
  EmptySearchResult,
  ExpandableOption,
} from './styles'

import Icon from "../Icon"
import useOnClickOutside from '../../../utils/useOnClickOutside';

const SearchFilter = ({
  options,
  placeholder,
  idKey,
  valueKey,
  className,
  onSelect,
  onClose,
  ...props
}) => {
  const [searchValue, setSearchValue] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)
  const wrapperRef = useRef(null)

  const filteredOptions = useMemo(() => {
    if (!searchValue) return options

    return options.filter(option => option[valueKey].toLocaleLowerCase().includes(searchValue.toLocaleLowerCase()))
  }, [searchValue, options])

  const handleInputChange = (e) => {
    setSearchValue(e.target.value)
  }

  const handleOptionClick = (option) => {
    onSelect(option)
  }

  useOnClickOutside(wrapperRef, () => {
    onClose();
  });

  return (
    <SearchFilterContainer className={className} ref={wrapperRef} {...props}>
      <DropdownSearch>
        <Icon name="search" className="SearchImg" />
        <SearchInput
          type="text"
          placeholder={placeholder}
          value={searchValue}
          onChange={handleInputChange}
        />
      </DropdownSearch>
      <DropdownOptions>
        {filteredOptions?.length > 0 ? (
          filteredOptions.map((option) => (
            <Option
              key={JSON.stringify(option)}
              onClick={() => {
                if (option?.expandable) {
                  console.log("expandable")
                  setIsExpanded(!isExpanded)
                } else {
                  handleOptionClick(option)
                }
              }}
            >
              <OptionText>{option[valueKey]}</OptionText>
              {
                !!option?.expandable && (
                  <Icon name="arrow-right" />
                )
              }
              {isExpanded && option?.expandable && (
                <ExpandableOption
                  style={{
                    position: 'fixed',
                    left: wrapperRef.current
                      ? wrapperRef.current.getBoundingClientRect().right + 8
                      : '0px',
                    top: wrapperRef.current
                      ? wrapperRef.current.getBoundingClientRect().top
                      : '0px',
                    maxWidth: '10rem',
                    background: '#fff',
                    zIndex: 9999,
                    height: '110px',
                    boxShadow: '0px 5px 5px 0px #00000033',
                    // boxShadow: '0px 3px 14px 0px #0000001F',
                    // boxShadow: '0px 8px 10px 0px #00000024',
                  }}
                >
                  <DropdownOptions style={{ maxHeight: '16rem', overflowY: 'auto' }}>
                    {option?.options?.length > 0 ? (
                      option.options.map((opt) => (
                        <Option
                          key={JSON.stringify(opt)}
                          onClick={(e) => {
                            e.stopPropagation()
                            handleOptionClick(opt)
                          }}
                        >
                          <OptionText>{opt[valueKey]}</OptionText>
                        </Option>
                      ))
                    ) : (
                      <EmptySearchResult>No results found</EmptySearchResult>
                    )}
                  </DropdownOptions>
                </ExpandableOption>
              )}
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