import React, { useState } from 'react';

import { FilterWidgetContainer, Header, GroupContainer, GroupTitle, Option, Options, Selection, Input } from './styles'

const FilterWidget = ({ config, onFilterChange }) => {
  const [selected, setSelected] = useState([]);

  const handleSelect = (option) => {
    if (!selected.includes(option)) {
      setSelected(sel => [...sel, option])
    } else {
      setSelected(sel => sel.filter(item => item !== option))
    }
  }

  const onSubmit = () => {
    const final = [];
    config.groups.forEach(item => {
      item.options.forEach(option => {
        if (selected.includes(option.displayValue)) {
          final.push(option);
        }
      })
    })
    if (onFilterChange) {
      onFilterChange(final)
    }
    console.log('selected', final)
  }

  return (
    <FilterWidgetContainer>
      <Header>
        {config.title && config.title}
        <button onClick={onSubmit}>Apply</button>
      </Header>
      {config.maxSelection && <Selection>{`Maximum selection : ${config.maxSelection}`}</Selection>}
      {
        config.groups.map((item) => (
          <GroupContainer key={item.name}>
            {
              item.name && <GroupTitle>{item.name}</GroupTitle>
            }
            <Options>
              {
                item.options.map(option => (
                  <Option key={option.displayValue}>
                    <Input
                      type={item.inputType}
                      id={option.displayValue}
                      name={item.name}
                      disabled={!selected.includes(option.displayValue) && selected.length === 8}
                      onChange={() => handleSelect(option.displayValue)}
                    />
                    <label htmlFor={option.displayValue}>{option.displayValue}</label>
                  </Option>
                ))
              }
            </Options>
          </GroupContainer>
        ))
      }
    </FilterWidgetContainer>
  );
}

export default FilterWidget;