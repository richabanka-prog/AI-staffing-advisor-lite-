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
  const [publisherSelections, setPublisherSelections] = useState([])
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
      setSelectedFilters(sf => [...sf.slice(0, index), payload, ...sf.slice(index + 1)])
      onChange(filterValue)
    } else {
      setSelectedFilters(sf => [...sf, payload])
      onChange([...selectedFilters, payload])
    }
    toggleExtendedFilters(false)
  }

  const handlePublisherSelection = (selections) => {
    const doesExist = !!selectedFilters.find(item => item.key === "Publisher type")
    const entry = { key: "Publisher type", matcher: "is", value: selections.map(item => item.value).join(",") }
    if (doesExist) {
      const index = selectedFilters.findIndex(item => item.key === "Publisher type")
      const filterValue = [...selectedFilters.slice(0, index), entry, ...selectedFilters.slice(index + 1)]
      setSelectedFilters(sf => [...sf.slice(0, index), entry, ...sf.slice(index + 1)])
      onChange(filterValue)
    } else {
      setSelectedFilters(sf => [...sf, entry])
      onChange([...selectedFilters, entry])
    }
    toggleExtendedFilters(false)
    setPublisherSelections(selections)
  }

  const handleRemoveFilter = (filter) => {
    const fitlerValue = selectedFilters.filter(item => item.key !== filter.key)
    setSelectedFilters(sf => sf.filter(item => item.key !== filter.key))
    if (filter.key === "Publisher type") {
      setPublisherSelections([])
    }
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
      setSuggestions(apiResponse)
    }
  }

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen)
    setClickedLabelIndex(index)
    setClickedLabel(item)
    setCurrentFilter(item)
  }

  const getPosition = () => {
    const nodes = [...containerRef.current?.childNodes]
    return `${nodes[clickedLabelIndex].offsetLeft}px`
  }

  useEffect(() => {
    setSelectedFilters(value)
    if (!!value?.find(item => item.key === "Publisher type")) {
      const pub = value?.find(item => item.key === "Publisher type")
      setPublisherSelections(PUBLISHER_TYPES.filter(item => pub.value.split(",").includes(item.value)))
    } else {
      setPublisherSelections([])
    }
  }, [value])

  const filtersToDisplay = useMemo(() => {
    const others = selectedFilters.filter(item => item.key !== "Publisher type")
    if (!publisherSelections.length) {
      return others
    }
    const entry = { key: "Publisher type", matcher: "is", value: publisherSelections.map(item => item.name).join(STRING_SEPARATOR) }
    return [
      ...others,
      entry
    ]
  }, [selectedFilters, publisherSelections])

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
            currentFilter?.name !== "Publisher type"
              ?
              <AutocompleteSearch
                suggestions={suggestions}
                title={currentFilter?.name}
                style={{ left: getPosition() }}
                filters={currentFilter?.name === "Publisher name" ? EXTENDED_FILTERS.slice(1) : EXTENDED_FILTERS}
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
                options={PUBLISHER_TYPES}
                style={{ left: getPosition() }}
                selected={publisherSelections}
                onSubmit={handlePublisherSelection}
                onClose={() => {
                  toggleExtendedFilters(false)
                }}
                placeholder="Search publishers"
              />
          )
        }
      </FilterContainer>
    </AdvancedFilterContainer>
  );
}

export default AdvancedFilters;