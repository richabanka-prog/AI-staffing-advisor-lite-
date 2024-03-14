import React, { useMemo, useState } from 'react';
import {
  FilterSelectionContainer,
  Title,
  OptionsContainer,
  OptionListContainer,
  Option,
  Label,
  EmptyContainer
} from './styles';

import Icon from '../../common/Icon';
import SearchBox from '../../common/SearchBox';
import EmptyText from '../../common/EmptyText';

const FilterSelection = ({
  title,
  count,
  options,
  displayKey = "value",
  valueKey = "id",
  selected,
  onSelect
}) => {
  const [searchText, setSearchText] = useState("")

  const filteredOptions = useMemo(() => {
    if (!options?.length) return []
    if (!searchText) return options

    return options.filter(option => option[displayKey].toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))
  }, [options, searchText, displayKey])

  return (
    <FilterSelectionContainer>
      <Title>{`${title} (${count})`}</Title>
      {
        !options?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        !!options?.length && (
          <OptionsContainer>
            <SearchBox
              type="text"
              placeholder="Search"
              value={searchText}
              onChange={setSearchText}
            />
            {
              !!filteredOptions?.length && (
                <OptionListContainer>
                  {
                    filteredOptions.map((option) => (
                      <Option
                        key={JSON.stringify(option)}
                        onClick={() => onSelect(option[valueKey])}
                        isSelected={option[valueKey] === selected}
                      >
                        <Label>{option[displayKey]}</Label>
                        <Icon name="arrow-right" style={{ cursor: "pointer" }} />
                      </Option>
                    ))
                  }
                </OptionListContainer>
              )
            }
            {
              !filteredOptions?.length && (
                <EmptyContainer>
                  <EmptyText />
                </EmptyContainer>
              )
            }
          </OptionsContainer>
        )
      }
    </FilterSelectionContainer>
  );
}

export default FilterSelection;
