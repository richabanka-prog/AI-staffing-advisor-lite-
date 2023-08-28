import React, { useEffect, useMemo, useState } from 'react';

import { FilterWidgetContainer, Header, GroupContainer, GroupTitle, Option, Options, Selection, Footer, EmptyContainer, Body } from './styles'

import Checkbox from '../../components/common/Checkbox';
import EmptyText from '../../components/common/EmptyText';
import Button from '../../components/common/Button';
import RadioButton from '../../components/common/RadioButton';
import Title from '../../components/common/Title';

const FilterWidget = ({ data, config, filters, onFilterChange }) => {
  const [selected, setSelected] = useState([]);
  const [filtersAfterApply, setFiltersAfterApply] = useState(filters);

  const handleSelect = (option) => {
    if (!selected.includes(option)) {
      setSelected(sel => [...sel, option])
    } else {
      setSelected(sel => sel.filter(item => item !== option))
    }
  }

  const onSubmit = () => {
    const final = [];
    if (!!filterConfig?.groups) {
      filterConfig.groups.forEach(item => {
        item.options.forEach(option => {
          if (selected.includes(option.displayValue)) {
            final.push(option);
          }
        })
      })
    } else {
      filterConfig.options.forEach(item => {
        if (selected.includes(item.filterKey)) {
          final.push(item);
        }
      })
    }
    if (onFilterChange) {
      if (filterConfig.updateFilterOnSubmit) {
        let payload = null;
        if (filterConfig.combineFilterValues) {
          payload = { [filterConfig.filtersToUpdate[0].name]: final.map(item => item.filterKey).join(",") }
        } else {
          payload = {
            ...filterConfig.filtersToUpdate.reduce((acc, lf, index) => ({ ...acc, [lf.name]: final[index].filterKey }), {})
          }
        }
        onFilterChange("viewMoreFilters", payload);
        setFiltersAfterApply(Object.values(payload));
      }
    }
  }

  const handleRadioButtonSelect = (option) => {
    const payload = {
      [filterConfig.filtersToUpdate[0].name]: option
    }
    setSelected([option])
    onFilterChange("viewMoreFilters", payload)
  }

  const onReset = () => {
    setSelected([])
  }

  useEffect(() => {
    console.time("perf::filter-start")
  }, [])

  const filterConfig = useMemo(() => {
    if (data?.length && !!config) {
      if (!!config?.groups) {
        return {
          ...config,
          groups: [
            {
              ...config.groups[0],
              options: data?.slice(0, config.groups[0].length).map((item) => ({ displayValue: item[config.metricTargetKey][config.metricValueKey], filterKey: item[config.filterTargetKey][config.filterValueKey] }))
            },
            {
              ...config.groups[1],
              options: data?.slice(config.groups[0].length).map((item) => ({ displayValue: item[config.metricTargetKey][config.metricValueKey], filterKey: item[config.filterTargetKey][config.filterValueKey] }))
            }
          ]
        }
      } else {
        return {
          ...config,
          options: data.map(item => ({ displayValue: item[config.metricTargetKey][config.metricValueKey], filterKey: item[config.filterTargetKey][config.filterValueKey] }))
        }
      }
    }
    return config;
  }, [data, config])

  useEffect(() => {
    if (filterConfig?.maxSelection && selected.length === 0) {
      if (filterConfig?.groups?.[0]?.options && filterConfig?.groups?.[1]?.options) {
        const select = [
          ...filterConfig.groups[0].options.map(item => item.displayValue),
          ...filterConfig.groups[1].options.map(item => item.displayValue)
        ].filter(Boolean).slice(0, config.maxSelection)
        setSelected(select);
        console.timeEnd("perf::filter-start")
        const final = []
        filterConfig.groups.forEach(item => {
          item.options.forEach(option => {
            if (select.includes(option.displayValue)) {
              final.push(option);
            }
          })
        })
        if (filterConfig.updateFilterOnSubmit) {
          let payload = null;
          if (filterConfig.combineFilterValues) {
            payload = { [filterConfig.filtersToUpdate[0].name]: final.map(item => item.filterKey).join(",") }
          }
          onFilterChange("viewMoreFilters", payload);
          setFiltersAfterApply(Object.values(payload));
        }
      }
    }
    if (filterConfig.getInitFiltersFromData) {
      const initFilters = filterConfig.options.filter(item => filters.includes(item.filterKey))
      setSelected(initFilters.map(i => i.filterKey))
      console.timeEnd("perf::filter-start")
    }
  }, [filterConfig?.maxSelection, filterConfig.groups, filterConfig.getInitFiltersFromData, filterConfig.options, filters, filterConfig.updateFilterOnSubmit, filterConfig.combineFilterValues, filterConfig.filtersToUpdate, selected.length, config.maxSelection, onFilterChange])

  useEffect(() => {
    if (filtersAfterApply === null) {
      setFiltersAfterApply(selected);
    }
  }, [filtersAfterApply, selected]);

  const isInitialAndCurrentFiltersSame = useMemo(() => {
    if (!filtersAfterApply || !selected) {
      return false;
    }

    const initialFiltersString = filtersAfterApply.slice().sort().join(", ");
    const selectedFiltersString = selected.slice().sort().join(", ");
    return initialFiltersString === selectedFiltersString;
  }, [selected, filtersAfterApply]);

  return (
    <FilterWidgetContainer>
      <Header>
        <Title text={!!filterConfig?.title ? filterConfig.title : ""} />
        {!!filterConfig?.selectionText && <Selection>{filterConfig.selectionText}</Selection>}
      </Header>
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      <Body>

        {
          !!data?.length && (
            filterConfig?.groups && filterConfig.groups.map((item) => (
              <GroupContainer key={item.name}>
                {
                  (item.name && item?.options?.length) ? <GroupTitle>{item.name}</GroupTitle> : null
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
                            disabled={!selected.includes(option.displayValue) && selected.length === filterConfig?.maxSelection}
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
              <Options style={{ padding: !!filterConfig?.inputType === "checkbox" ? "1rem 1.2rem" : "1rem 0.8rem" }}>
                {
                  filterConfig.options.map((option) => (
                    <Option key={option.filterKey}>
                      {
                        filterConfig?.inputType === "checkbox" ? (
                          <Checkbox
                            id={option.filterKey}
                            label={option.displayValue}
                            checked={selected.includes(option.filterKey)}
                            name={option.filterKey}
                            disabled={!selected.includes(option.filterKey) && selected.length === filterConfig?.maxSelection}
                            onChange={() => handleSelect(option.filterKey)}
                          />
                        ) : (
                          <RadioButton
                            id={option.filterKey}
                            label={option.displayValue}
                            checked={selected.includes(option.filterKey)}
                            name={option.filterKey}
                            disabled={!selected.includes(option.filterKey) && selected.length === filterConfig?.maxSelection}
                            onChange={() => handleRadioButtonSelect(option.filterKey)}
                          />
                        )
                      }
                    </Option>
                  ))
                }
              </Options>
            ))
        }
      </Body>
      {
        (data?.length > 0 && filterConfig?.inputType === "checkbox") && (
          <Footer>
            <Button
              style={{ flex: "1" }}
              text="Reset"
              onClick={onReset}
            />
            <Button
              style={{ flex: "1" }}
              text="Apply"
              type="submit"
              disabled={selected.length === 0 || (filterConfig.selectMax && selected.length !== filterConfig.maxSelection) || isInitialAndCurrentFiltersSame}
              onClick={onSubmit}
            />
          </Footer>
        )
      }
    </FilterWidgetContainer>
  );
}

export default FilterWidget;