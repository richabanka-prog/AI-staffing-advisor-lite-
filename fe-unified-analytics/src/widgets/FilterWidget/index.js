import React, { useEffect, useMemo, useState } from 'react';

import { FilterWidgetContainer, Header, GroupContainer, GroupTitle, Option, Options, Selection, Footer, EmptyContainer } from './styles'

import Checkbox from '../../components/common/Checkbox';
import EmptyText from '../../components/common/EmptyText';
import Button from '../../components/common/Button';

const FilterWidget = ({ data, config, filters, onFilterChange }) => {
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
        if (selected.includes(item.name)) {
          final.push(item);
        }
      })
    }
    if (onFilterChange) {
      if (filterConfig.filterUpdate) {
        const payload = {
          custom: final,
          filters: filterConfig.lookerFilters.reduce((acc, lf, index) => ({ ...acc, [lf.name]: selected[index].toLocaleLowerCase() }), {})
        }
        onFilterChange("config&filter", payload)
      } else {
        onFilterChange("config", final)
      }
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
      if (filterConfig?.groups?.[0]?.options && filterConfig?.groups?.[1]?.options) {
        setSelected([
          ...filterConfig.groups[0].options.map(item => item.displayValue),
          ...filterConfig.groups[1].options.map(item => item.displayValue)
        ].filter(Boolean).slice(0, config.maxSelection))
      }
    }
    if (filterConfig.getInitFiltersFromData) {
      console.log({ filters });
      const filterValues = Object.values(filters);
      console.log({ filterValues })
      const initFilters = filterConfig.options.filter(item => filterValues.includes(item.name.toLocaleLowerCase()))
      console.log({ initFilters })
      setSelected(initFilters.map(i => i.name))
      onFilterChange("config", { custom: initFilters })
    }
  }, [filterConfig.maxSelection, filterConfig.groups, filterConfig.getInitFiltersFromData, onFilterChange])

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
            <Options style={{ padding: "1rem 1.2rem" }}>
              {
                filterConfig.options.map((option) => (
                  <Option key={option.name}>
                    <Checkbox
                      type={filterConfig.inputType}
                      id={option.name}
                      label={option.name}
                      checked={selected.includes(option.name)}
                      name={option.name}
                      disabled={!selected.includes(option.name) && selected.length === filterConfig.maxSelection}
                      onChange={() => handleSelect(option.name)}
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
              text="Reset"
              onClick={onReset}
            />
            <Button
              text="Apply"
              type="submit"
              disabled={selected.length === 0 || (filterConfig.selectMax && selected.length !== filterConfig.maxSelection)}
              onClick={onSubmit}
            />
          </Footer>
        )
      }
    </FilterWidgetContainer>
  );
}

export default FilterWidget;