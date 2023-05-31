import React, { useEffect, useMemo, useState } from 'react';

import { FilterWidgetContainer, Header, GroupContainer, GroupTitle, Option, Options, Selection, Button, Footer, EmptyContainer } from './styles'

import Checkbox from '../../components/common/Checkbox';
import EmptyText from '../../components/common/EmptyText';

const FilterWidget = ({ data, config, onFilterChange }) => {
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
    filterConfig.groups.forEach(item => {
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

  const onReset = () => {
    setSelected([])
  }

  const filterConfig = useMemo(() => {
    if (config.type === "hiringFunnel" && data?.length > 0) {
      return {
        ...config,
        groups: [
          {
            ...config.groups[0],
            options: data?.slice(0, 3).map((item) => ({ displayValue: item[config.groups[0].titleTargetKey][config.groups[0].titleValueKey] }))
          },
          {
            ...config.groups[1],
            options: data?.slice(3).map((item) => ({ displayValue: item[config.groups[0].titleTargetKey][config.groups[0].titleValueKey] }))
          }
        ]
      }
    }
    return config;
  }, [data, config])

  useEffect(() => {
    if (filterConfig.maxSelection && !!filterConfig.groups && selected.length === 0) {
      if (filterConfig.groups[0].options && filterConfig.groups[1].options) {
        setSelected([
          ...filterConfig.groups[0].options.map(item => item.displayValue),
          ...filterConfig.groups[1].options.map(item => item.displayValue)
        ].filter(Boolean).slice(0, config.maxSelection))
      }
    }
  }, [filterConfig.maxSelection, filterConfig.groups, selected])

  return (
    <FilterWidgetContainer>
      <Header>
        {filterConfig.title && filterConfig.title}
      </Header>
      {filterConfig.maxSelection && <Selection>{`Maximum selection : ${filterConfig.maxSelection}`}</Selection>}
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        !!data?.length && (
          filterConfig && filterConfig.groups.map((item) => (
            <GroupContainer key={item.name}>
              {
                item.name && <GroupTitle>{item.name}</GroupTitle>
              }
              <Options>
                {
                  !!item?.options && (
                    item.options.map(option => (
                      <Option key={option.displayValue}>
                        <Checkbox
                          type={item.inputType}
                          id={option.displayValue}
                          label={option.displayValue}
                          checked={selected.includes(option.displayValue)}
                          name={item.name}
                          disabled={!selected.includes(option.displayValue) && selected.length === 8}
                          onChange={() => handleSelect(option.displayValue)}
                        />
                      </Option>
                    )))
                }
              </Options>
            </GroupContainer>
          )))
      }
      {
        data?.length > 0 && (
          <Footer>
            <Button
              type="submit"
              disabled={selected.length === 0}
              onClick={onSubmit}
            >
              Apply
            </Button>
            <Button
              onClick={onReset}
            >
              Reset
            </Button>
          </Footer>
        )
      }
    </FilterWidgetContainer>
  );
}

export default FilterWidget;