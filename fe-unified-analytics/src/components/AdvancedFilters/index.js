import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  AdvancedFilterContainer,
  MoreFilter,
  FilterContainer,
} from './styles'

import FilterLabel from '../common/FilterLabel';
import SearchFilter from '../common/SearchFilter';
import AutocompleteSearch from '../common/AutocompleteSearch';
import MultiSelect from '../common/Multiselect';
import Icon from '../common/Icon';

import {
  EXPANSIONS_TYPES,
  LOOKER_FILTER_KEYS,
  PUBLISHER_TYPES,
  STRING_SEPARATOR,
} from '../../constants/AppConstants';
import { fetchSuggestions } from '../../helpers/commonHelper';
import { getSuggestionsFromHierarchy } from './helpers';

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" },
  { title: "contains" },
  { title: "doesn't contain" },
  { title: "starts with" },
  { title: "ends with" },
]

const HIERARCHY_FIELDS = [
  "Campaign name",
  "Job group name"
]

const MULTISELECT_FILTERS = [
  {
    name: "Publisher type",
    placeholder: "Search publishers",
    options: PUBLISHER_TYPES
  },
  {
    name: "Expansions",
    placeholder: "Search expansions",
    options: EXPANSIONS_TYPES
  }
]

const AdvancedFilters = ({
  filters,
  hierarchyData,
  className,
  disabled,
  value,
  onChange,
}) => {
  let [searchParams] = useSearchParams();
  const [isFilterSelectionOpen, toggleFilterSelection] = useState(false)
  const [isExtendedFiltersOpen, toggleExtendedFilters] = useState(false)
  const [currentFilter, setCurrentFilter] = useState(null)
  const [selectedFilters, setSelectedFilters] = useState([])
  const [multiselectSelections, setMultiselectSelections] = useState({})
  const [isLoading, toggleLoading] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [searchText, setSearchText] = useState("")
  const [clickedLabelIndex, setClickedLabelIndex] = useState(0)
  const [clickedLabel, setClickedLabel] = useState(null)

  const containerRef = useRef(null)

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
      onChange(filterValue)
    } else {
      onChange([...selectedFilters, payload])
    }
    toggleExtendedFilters(false)
  }

  const handleMultiselectSelection = (selections) => {
    const filterName = currentFilter.name
    const entry = { key: filterName, matcher: "is", value: selections.map(item => item.value).join(",") }
    const existing = selectedFilters.find(item => item.key === filterName)
    if (!!existing) {
      const index = selectedFilters.findIndex(item => item.key === filterName)
      const filterValue = [...selectedFilters.slice(0, index), entry, ...selectedFilters.slice(index + 1)]
      onChange(filterValue)
    } else {
      onChange([...selectedFilters, entry])
    }
    toggleExtendedFilters(false)
  }

  const handleRemoveFilter = (filter) => {
    const fitlerValue = selectedFilters.filter(item => item.key !== filter.key)
    onChange(fitlerValue)
  }

  async function getSuggestions(search) {
    const params = Object.fromEntries([...searchParams]);
    let field = "", filterKey = ""
    field = filters?.find(item => item.name === currentFilter.name)?.field
    if (HIERARCHY_FIELDS.includes(currentFilter.name)) {
      const sugs = getSuggestionsFromHierarchy(hierarchyData, search, currentFilter.name.toLocaleLowerCase())
      setSuggestions(sugs.map(item => item.name))
    } else {
      if (!!currentFilter?.mojoKey) {
        // job fields
        filterKey = currentFilter.mojoKey
      } else {
        // cif fields
        filterKey = currentFilter.name
      }
      const payload = {
        clientId: params[LOOKER_FILTER_KEYS.CLIENT_ID],
        query: `${filterKey}:${search}`
      }
      const apiResponse = await fetchSuggestions(payload);
      setSuggestions(apiResponse?.data || [])
    }
  }

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen)
    setClickedLabelIndex(index)
    setClickedLabel(item)
    setCurrentFilter(filterOptions.find(i => i.name === item.key))
  }

  const getPosition = () => {
    const nodes = [...containerRef.current?.childNodes]
    return `${nodes[clickedLabelIndex].offsetLeft}px`
  }

  useEffect(() => {
    setSelectedFilters(value)
    const multiSelects = value.filter(item => !!MULTISELECT_FILTERS.find(i => i.name === item.key))
    if (multiSelects?.length) {
      const multiSelectValue = multiSelects.reduce((acc, item) => {
        const entry = MULTISELECT_FILTERS.find(i => i.name === item.key)
        const options = entry.options.filter(i => item.value.split(",").includes(i.value))
        return {
          ...acc,
          ...{ [item.key]: options }
        }
      }, {})
      setMultiselectSelections(multiSelectValue)
    } else {
      setMultiselectSelections([])
    }
  }, [value])

  const filtersToDisplay = useMemo(() => {
    const others = selectedFilters.filter(item => !MULTISELECT_FILTERS.find(i => i.name === item.key))
    if (!Object.entries(multiselectSelections)?.length) {
      return others
    }

    const entries = Object.entries(multiselectSelections).map(([key, value]) => ({
      key,
      matcher: "is",
      value: value.map(item => item.name).join(STRING_SEPARATOR)
    }))
    return [
      ...others,
      ...entries
    ]
  }, [selectedFilters, multiselectSelections])

  useEffect(() => {
    const fetchData = async (search) => {
      try {
        await getSuggestions(search);
        toggleLoading(false)
      } catch (error) {
        console.log(error);
        toggleLoading(false)
      } finally {
      }
    };
    if (searchText.length >= 1) {
      console.log("getting suggestions for ", searchText)
      toggleLoading(true)
      fetchData(searchText);
    }
  }, [searchText])

  const filterOptions = filters?.filter(
    (item) => !!item.enabled
  ) || [];

  return (
    <AdvancedFilterContainer className={className}>
      <Icon name="filter" alt="filter" className="FilterIcon" />
      <FilterContainer ref={containerRef}>
        {
          filtersToDisplay?.map((item, index) => (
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
          (selectedFilters.length !== filterOptions.length) && (
            <MoreFilter
              active={isFilterSelectionOpen || isExtendedFiltersOpen}
              disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  toggleFilterSelection(true)
                  setClickedLabelIndex(selectedFilters.length)
                  setClickedLabel(null)
                }
              }}>
              + More filters
            </MoreFilter>
          )
        }
        {
          isFilterSelectionOpen && (
            <SearchFilter
              options={filterOptions.filter(item => !selectedFilters.find(i => i.key === item.name))}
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
            !MULTISELECT_FILTERS.find(item => item.name === currentFilter?.name)
              ?
              <AutocompleteSearch
                suggestions={suggestions}
                title={currentFilter?.name}
                style={{ left: getPosition() }}
                filters={EXTENDED_FILTERS}
                selected={clickedLabel}
                className="ExtendedFilter"
                isLoading={isLoading}
                onClose={() => {
                  toggleExtendedFilters(false)
                }}
                onSubmit={handleExtendedFilterSelection}
                onTextChange={(text) => setSearchText(text)}
              />
              :
              <MultiSelect
                title={currentFilter?.name}
                className="Multiselect"
                options={MULTISELECT_FILTERS.find(item => item.name === currentFilter?.name).options}
                style={{ left: getPosition() }}
                selected={multiselectSelections[currentFilter?.name]}
                onSubmit={handleMultiselectSelection}
                onClose={() => {
                  toggleExtendedFilters(false)
                }}
                placeholder={MULTISELECT_FILTERS.find(item => item.name === currentFilter?.name).placeholder}
              />
          )
        }
      </FilterContainer>
    </AdvancedFilterContainer>
  );
}

export default AdvancedFilters;