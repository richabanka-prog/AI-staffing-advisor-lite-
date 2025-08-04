import React, { useState, useRef } from 'react';

import {
  AdvancedFilterContainer,
  FilterContainer,
  MoreFilter,
} from './styles';

import FilterLabel from '../../../../components/common/FilterLabel';
import Icon from '../../../../components/common/Icon';

import { HCA_ADVANCED_FILTERS } from '../../constants';
import SearchFilter from '../../../../components/common/SearchFilter';
import AutocompleteSearch from '../../../../components/common/AutocompleteSearch';

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" },
  { title: "contains" },
  { title: "doesn't contain" },
  { title: "starts with" },
  { title: "ends with" },
]

// Static demo data for suggestions
const DEMO_SUGGESTIONS = {
  division: [
    { id: 1, name: "North Division", value: "North Division" },
    { id: 2, name: "South Division", value: "South Division" },
    { id: 3, name: "East Division", value: "East Division" },
    { id: 4, name: "West Division", value: "West Division" },
  ],
  hospital_name: [
    { id: 1, name: "General Hospital", value: "General Hospital" },
    { id: 2, name: "City Medical Center", value: "City Medical Center" },
    { id: 3, name: "Regional Health", value: "Regional Health" },
    { id: 4, name: "Community Hospital", value: "Community Hospital" },
  ],
  ces_name: [
    { id: 1, name: "CES Alpha", value: "CES Alpha" },
    { id: 2, name: "CES Beta", value: "CES Beta" },
    { id: 3, name: "CES Gamma", value: "CES Gamma" },
    { id: 4, name: "CES Delta", value: "CES Delta" },
  ],
  event_type: [
    { id: 1, name: "Page View", value: "Page View" },
    { id: 2, name: "Click", value: "Click" },
    { id: 3, name: "Form Submit", value: "Form Submit" },
    { id: 4, name: "Download", value: "Download" },
  ],
  landing_page_name: [
    { id: 1, name: "Home Page", value: "Home Page" },
    { id: 2, name: "Services Page", value: "Services Page" },
    { id: 3, name: "Contact Page", value: "Contact Page" },
    { id: 4, name: "About Page", value: "About Page" },
  ],
  campaign_name: [
    { id: 1, name: "Summer Campaign", value: "Summer Campaign" },
    { id: 2, name: "Winter Campaign", value: "Winter Campaign" },
    { id: 3, name: "Holiday Campaign", value: "Holiday Campaign" },
    { id: 4, name: "Spring Campaign", value: "Spring Campaign" },
  ],
}

const AdvancedFilters = ({
  tab = "overview",
  value = [],
  onChange = () => {},
  disabled = false,
}) => {

  const [isFilterSelectionOpen, toggleFilterSelection] = useState(false)
  const [isExtendedFiltersOpen, toggleExtendedFilters] = useState(false)
  const [currentFilter, setCurrentFilter] = useState(null)
  const [selectedFilters, setSelectedFilters] = useState(value)
  const [clickedLabelIndex, setClickedLabelIndex] = useState(0)
  const [clickedLabel, setClickedLabel] = useState(null)
  const [searchText, setSearchText] = useState("")

  const containerRef = useRef(null);

  // Get available filters based on current tab
  const availableFilters = HCA_ADVANCED_FILTERS[tab] || []

  const handleFilterSelection = (option) => {
    setCurrentFilter(option)
    toggleFilterSelection(false)
    toggleExtendedFilters(true)
  }

  const handleExtendedFilterSelection = (payload) => {
    const doesExist = !!selectedFilters.find(item => item.key === payload.key)
    if (doesExist) {
      const index = selectedFilters.findIndex(item => item.key === payload.key)
      const filterValue = [...selectedFilters.slice(0, index), payload, ...selectedFilters.slice(index + 1)]
      setSelectedFilters(filterValue)
      onChange(filterValue)
    } else {
      const newFilters = [...selectedFilters, payload]
      setSelectedFilters(newFilters)
      onChange(newFilters)
    }
    toggleExtendedFilters(false)
  }

  const handleRemoveFilter = (filter) => {
    const filterValue = selectedFilters.filter(item => item.key !== filter.key)
    setSelectedFilters(filterValue)
    onChange(filterValue)
  }

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen)
    setClickedLabelIndex(index)
    setClickedLabel(item)
    setCurrentFilter(availableFilters.find(i => i.key === item.key))
  }

  const getPosition = () => {
    const nodes = [...containerRef.current?.childNodes]
    return `${nodes[clickedLabelIndex]?.offsetLeft || 0}px`
  }

  if (!availableFilters?.length) return null

  return (
    <AdvancedFilterContainer>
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
          (selectedFilters.length !== availableFilters.length) && (
            <MoreFilter
              active={isFilterSelectionOpen || isExtendedFiltersOpen}
              disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  toggleFilterSelection(true)
                  setClickedLabelIndex(selectedFilters.length)
                  setClickedLabel(null);
                }
              }}>
              + {selectedFilters?.length >= 1 ? "More" : "Add"} filters
            </MoreFilter>
          )
        }
         {
          isFilterSelectionOpen && (
            <SearchFilter
              options={availableFilters}
              style={{ left: getPosition() }}
              idKey="key"
              valueKey="title"
              className="SearchFilter"
              placeholder="Search filter"
              onSelect={handleFilterSelection}
              onClose={() => toggleFilterSelection(false)}
            />
          )
        }
        {
          isExtendedFiltersOpen && (
            <AutocompleteSearch
                suggestions={DEMO_SUGGESTIONS[currentFilter?.key]}
                title={currentFilter?.title}
                style={{ left: getPosition() }}
                filters={EXTENDED_FILTERS}
                selected={clickedLabel}
                suggestionsEnabled={false}
                className="ExtendedFilter"
                isLoading={false}
                onClose={() => {
                  toggleExtendedFilters(false)
                }}
                onSubmit={handleExtendedFilterSelection}
                onTextChange={(text) => setSearchText(text)}
                onSelect={() => { }}
              />
          )
        }
      </FilterContainer>
    </AdvancedFilterContainer>
  );
}

export default AdvancedFilters;