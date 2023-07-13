import React, { useState } from 'react';

import {
  ReportsFilterContainer,
  MoreFilter
} from './styles'
import filter from '../../assets/icons/filter.svg'

import FilterLabel from '../common/FilterLabel';
import SearchFilter from '../common/SearchFilter';
import AutocompleteSearch from '../common/AutocompleteSearch';
import MultiSelectDropdown from '../common/MultiSelectDropdown';


const FILTER_OPTIONS = [
  { id: 1, name: "Campaign name" },
  { id: 2, name: "Job group name" },
  { id: 3, name: "Publisher name" },
  { id: 4, name: "Publisher type" },
]

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" },
  { title: "contains" },
  { title: "doesn't contain" },
  { title: "starts with" },
  { title: "ends with" },
]

const ReportsFilters = ({
  onChange,
}) => {
  const [isFilterSelectionOpen, toggleFilterSelection] = useState(false)
  const [isExtendedFiltersOpen, toggleExtendedFilters] = useState(false)
  const [currentFilter, setCurrentFilter] = useState(null)
  const [selectedFilters, setSelectedFilters] = useState([])

  const handleFilterSelection = (option) => {
    setCurrentFilter(option.name)
    toggleFilterSelection(false)
    toggleExtendedFilters(true)
  }

  const handleExtendedFilterSelection = (payload) => {
    const doesExist = !!selectedFilters.find(item => item.key === payload.key)
    if (doesExist) {
      setSelectedFilters(sf => [...sf.filter(item => item.key !== payload.key), payload])
    } else {
      setSelectedFilters(sf => [...sf, payload])
    }
    toggleExtendedFilters(false)
  }

  return (
    <ReportsFilterContainer>
      <img src={filter} alt="filter" />
      {
        selectedFilters?.map(item => (
          <FilterLabel key={item.key} label={`${item.key} ${item.matcher}`} text={item.value} onClick={() => {
            toggleExtendedFilters(!isExtendedFiltersOpen)
          }} />
        ))
      }
      <MoreFilter>
        <span onClick={() => {
          toggleFilterSelection(true)
        }}>+ More filters</span>
        {
          isFilterSelectionOpen && (
            <SearchFilter
              options={FILTER_OPTIONS}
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
            currentFilter !== "Publisher type"
              ?
              <AutocompleteSearch
                title={currentFilter}
                filters={EXTENDED_FILTERS}
                className="ExtendedFilter"
                onClose={() => {
                  toggleExtendedFilters(false)
                }}
                onSubmit={handleExtendedFilterSelection}
              />
              :
              <MultiSelectDropdown
                title={currentFilter}
                className="Multiselect"
                options={[{ id: "1", value: "All" }, { id: "2", value: "Pub 1" }, { id: "3", value: "Pub 2" }]}
                selected={"2,1"}
                // onChange={handleAgencyFilterChange}
                // dropdownSubtextVisible={isInstanceDropdownSubtextVisible()}
                // displayFormatter={getInstanceDropdownDisplayLabel}
                placeholder="Search publishers"
                // isLastChangedFilter={lastChangedFilter === DROPDOWN_ENTITY.AGENCY}
                submitButton
              />
          )
        }
      </MoreFilter>
    </ReportsFilterContainer>
  );
}

export default ReportsFilters;