import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  AdvancedFilterContainer,
  MoreFilter,
  FilterContainer,
} from './styles'

import FilterLabel from '../../../../components/common/FilterLabel';
import SearchFilter from '../../../../components/common/SearchFilter';
import Icon from '../../../../components/common/Icon';

import Mixpanel from '../../../../services/MixPanel';
import { getScreenName } from '../../../../utils/helpers';
import { getFilterOptions } from './helpers';

const AdvancedFilters = ({
  filters,
  data,
  sourcerData,
  insightsData,
  clientsData,
  costCentresData,
  className,
  disabled,
  value,
  onChange,
  type = "analytics"
}) => {
  const [isFilterSelectionOpen, toggleFilterSelection] = useState(false)
  const [isExtendedFiltersOpen, toggleExtendedFilters] = useState(false)
  const [currentFilter, setCurrentFilter] = useState(null)
  const [selectedFilters, setSelectedFilters] = useState([])
  const [clickedLabelIndex, setClickedLabelIndex] = useState(0)

  const containerRef = useRef(null)

  const filterOptions = useMemo(() => {
    return getFilterOptions({ filter: currentFilter, data, sourcerData })
  }, [currentFilter, data, sourcerData])

  const handleFilterSelection = (option) => {
    if (["Sponsored", "Non sponsored"].includes(option.name)) {
      onChange([
        ...selectedFilters,
        {
          key: "Source type",
          matcher: "is",
          value: option.name,
          field: option.field
        }
      ])
      toggleExtendedFilters(false)
      toggleFilterSelection(false)
      return
    }

    setCurrentFilter(option)
    toggleFilterSelection(false)
    toggleExtendedFilters(true)
  }

  const handleExtendedFilterSelection = (filter) => {
    onChange([
      ...selectedFilters,
      {
        key: currentFilter.name,
        matcher: "is",
        value: filter.name,
        field: filter.key
      }
    ])
    toggleExtendedFilters(false)
  }

  const handleRemoveFilter = (filter) => {
    const fitlerValue = selectedFilters.filter(item => item.key !== filter.key)
    onChange(fitlerValue)
  }

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen)
    setClickedLabelIndex(index)
    setClickedLabel(item)
    setCurrentFilter(filters?.find(i => i.name === item.key))
  }

  const getPosition = () => {
    const nodes = [...containerRef.current?.childNodes]
    return `${nodes?.[clickedLabelIndex]?.offsetLeft}px`
  }

  useEffect(() => {
    setSelectedFilters(value)
  }, [value])

  if (!filters?.length) return null

  return (
    <AdvancedFilterContainer className={className}>
      <Icon name="filter" alt="filter" className="FilterIcon" />
      <FilterContainer ref={containerRef}>
        {
          selectedFilters?.map((item, index) => (
            <FilterLabel
              key={item.key}
              label={`${item.key} ${item.matcher}`}
              text={item.value}
              disabled={disabled}
              onClick={() => handleLabelClick(item, index)}
              onRemove={() => handleRemoveFilter(item)}
            />
          ))
        }
        {
          (selectedFilters?.length !== filters?.length) && (
            <MoreFilter
              active={isFilterSelectionOpen || isExtendedFiltersOpen}
              disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  toggleFilterSelection(true)
                  setClickedLabelIndex(selectedFilters?.length)
                  Mixpanel.trackEvent(`${selectedFilters?.length >= 1 ? "More" : "Add"} Filters Clicked`, {
                    'Screen name': getScreenName()
                  })
                }
              }}>
              + {selectedFilters?.length >= 1 ? "More" : "Add"} filters
            </MoreFilter>
          )
        }
        {
          isFilterSelectionOpen && (
            <SearchFilter
              options={filters.filter(item => !selectedFilters?.find(i => i.key === item.name))}
              style={{ left: getPosition() }}
              idKey="id"
              valueKey="name"
              className="SearchFilter"
              placeholder="Search filter"
              onSelect={handleFilterSelection}
              onClose={() => toggleFilterSelection(false)}
            />
          )
        }
        {
          isExtendedFiltersOpen && (
            <SearchFilter
              options={filterOptions}
              style={{ left: getPosition() }}
              idKey="id"
              valueKey="name"
              className="SearchFilter"
              placeholder={`Search ${currentFilter?.name}`}
              onSelect={handleExtendedFilterSelection}
              onClose={() => toggleExtendedFilters(false)}
            />
          )
        }
      </FilterContainer>
    </AdvancedFilterContainer>
  );
}

export default AdvancedFilters;