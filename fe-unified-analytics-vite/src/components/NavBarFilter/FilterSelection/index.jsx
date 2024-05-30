import React from 'react';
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
import EmptyText from '../../common/EmptyText';

const FilterSelection = ({
  title,
  count,
  options,
  displayKey = "value",
  valueKey = "id",
  currentLevel,
  expandable = true,
  selected,
  onSelect
}) => {
  return (
    <FilterSelectionContainer isCurrentLevel={currentLevel === title}>
      <Title>{`${title} ${count !== 0 ? `(${count})` : ""}`}</Title>
      {
        !options?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        !!options?.length && (
          <OptionsContainer isLast={!expandable}>
            <OptionListContainer>
              {
                options.map((option) => (
                  <Option
                    key={JSON.stringify(option)}
                    onClick={() => onSelect(option[valueKey])}
                    isSelected={option[valueKey] === selected}
                    isCurrentLevel={currentLevel === title}
                  >
                    <Label
                      isSelected={option[valueKey] === selected}
                      isCurrentLevel={currentLevel === title}
                    >
                      {option[displayKey]}
                    </Label>
                    {
                      expandable && (
                        <Icon
                          name={((option[valueKey] === selected) && (currentLevel === title)) ? "tick" : "arrow-right"}
                          style={{ cursor: "pointer" }}
                          width="14"
                          height="14"
                        />
                      )
                    }
                  </Option>
                ))
              }
            </OptionListContainer>
          </OptionsContainer>
        )
      }
    </FilterSelectionContainer>
  );
}

export default FilterSelection;
