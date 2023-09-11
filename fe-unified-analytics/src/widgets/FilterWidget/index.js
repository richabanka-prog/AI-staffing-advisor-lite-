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
        setFiltersAfterApply(final.map(item => item.filterKey));
        onFilterChange(payload);
      }
    }
  }

  const handleRadioButtonSelect = (option) => {
    const payload = {
      [filterConfig.filtersToUpdate[0].name]: option
    }
    setSelected([option])
    onFilterChange(payload)
  }

  const onReset = () => {
    console.log('filtersAfterApply, selected', filtersAfterApply, selected);
    setSelected(filtersAfterApply)
  }

  useEffect(() => {
    console.time("perf::filter-start")
  }, [])

  const filterConfig = useMemo(() => {
    if (data?.length && !!config) {
      if (!!config?.groups) {
        if (!data[0]?.["filter_data.conversion"]) {
          return {
            ...config,
            groups: [
              {
                ...config.groups[0],
                options: data?.slice(0, config.groups[0].length).map((item) => ({ displayValue: item[config.metricTargetKey], filterKey: item[config.filterTargetKey] }))
              },
              {
                ...config.groups[1],
                options: data?.slice(config.groups[0].length).map((item) => ({ displayValue: item[config.metricTargetKey], filterKey: item[config.filterTargetKey] }))
              }
            ]
          }
        }

        return {
          ...config,
          groups: config.groups.map((group) => ({
            ...group,
            options: data
              .filter(
                (dataObj) => dataObj?.["filter_data.conversion"] === group?.name
              )
              ?.map((item) => ({
                displayValue: item[config.metricTargetKey],
                filterKey: item[config.filterTargetKey],
              })),
          })),
        };
      } else {
        return {
          ...config,
          options: data.map((item) => ({
            displayValue: item[config.metricTargetKey],
            filterKey: item[config.filterTargetKey],
          })),
        };
      }
    }
    return config;
  }, [data, config]);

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
        if (filterConfig?.updateFilterOnSubmit) {
          let payload = null;
          if (filterConfig?.combineFilterValues) {
            payload = { [filterConfig?.filtersToUpdate[0].name]: final.map(item => item.filterKey).join(",") }
            setFiltersAfterApply(final.map(item => item.filterKey));
          }
          onFilterChange(payload);
        }
      }
    }
    if (!!filterConfig?.getInitFiltersFromData && !!filterConfig?.options) {
      const initFilters = filterConfig.options.filter(item => filters.includes(item.filterKey))
      setSelected(initFilters.map(i => i.filterKey))
      console.timeEnd("perf::filter-start")
    }
  }, [filterConfig?.maxSelection, filterConfig?.groups, filterConfig?.getInitFiltersFromData, filterConfig?.options, filters])

  const isInitialAndCurrentFiltersSame = useMemo(() => {
    if (!filtersAfterApply || !selected) {
      return false;
    }

    const initialFiltersString = filtersAfterApply.slice().sort().join(", ");
    const selectedFiltersString = selected.slice().sort().join(", ");
    return initialFiltersString === selectedFiltersString;
  }, [selected, filtersAfterApply]);

  const isPreSelectedItem = (filterKey) => {
    if(!filtersAfterApply){
      return false;
    }
    return filtersAfterApply.includes(filterKey);
  };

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
                            isPreSelected={isPreSelectedItem(option.filterKey)}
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
            (!filterConfig?.groups && !!filterConfig?.options) && (
              <Options style={{ padding: "1rem 2rem" }}>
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
                            isPreSelected={isPreSelectedItem(option.filterKey)}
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
              text="Reset"
              onClick={onReset}
              style={{flex: '1'}}
            />
            <Button
              text="Apply"
              style={{flex: '1'}}
              type="submit"
              disabled={selected.length === 0 || (filterConfig?.selectMax && selected.length !== filterConfig?.maxSelection) || isInitialAndCurrentFiltersSame}
              onClick={onSubmit}
            />
          </Footer>
        )
      }
    </FilterWidgetContainer>
  );
}

export default FilterWidget;