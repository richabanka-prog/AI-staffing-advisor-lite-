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
    if (filterConfig.parseFromData) {
      filterConfig.groups.forEach(item => {
        item.options.forEach(option => {
          if (selected.includes(option.displayValue)) {
            final.push(option);
          }
        })
      })
    } else {
      filterConfig.options.forEach(item => {
        if (selected.includes(JSON.stringify(item))) {
          final.push(item);
        }
      })
    }
    if (onFilterChange) {
      onFilterChange(final)
    }
    console.log('selected', final)
  }

  const onReset = () => {
    setSelected([])
  }

  const filterConfig = useMemo(() => {
    if (config.parseFromData && data?.length > 0) {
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
    if (filterConfig.maxSelection && selected.length === 0) {
      if (filterConfig?.groups[0].options && filterConfig?.groups[1].options) {
        setSelected([
          ...filterConfig.groups[0].options.map(item => item.displayValue),
          ...filterConfig.groups[1].options.map(item => item.displayValue)
        ].filter(Boolean).slice(0, config.maxSelection))
      } else if (filterConfig?.options) {
        const toSelect = filterConfig.options.map(i => JSON.stringify(i)).filter(Boolean).slice(0, config.maxSelection)
        setSelected(toSelect)
        onFilterChange(toSelect)
      }
    }
  }, [filterConfig.maxSelection, filterConfig.groups])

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
          filterConfig?.groups && filterConfig.groups.map((item) => (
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
                          disabled={!selected.includes(option.displayValue) && selected.length === filterConfig.maxSelection}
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
        !!data?.length && (
          (!filterConfig.groups && !!filterConfig?.options) && (
            <Options style={{ padding: "1rem 0" }}>
              {
                filterConfig.options.map((option) => (
                  <Option key={option.name}>
                    <Checkbox
                      type={filterConfig.inputType}
                      id={option.name}
                      label={option.name}
                      checked={selected.includes(JSON.stringify(option))}
                      name={option.name}
                      disabled={!selected.includes(JSON.stringify(option)) && selected.length === filterConfig.maxSelection}
                      onChange={() => {
                        const optString = JSON.stringify(option)
                        if (!selected.includes(optString)) {
                          setSelected(sel => [...sel, optString])
                        } else {
                          setSelected(sel => sel.filter(item => item !== optString))
                        }
                      }}
                    />
                  </Option>
                ))
              }
            </Options>
          ))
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