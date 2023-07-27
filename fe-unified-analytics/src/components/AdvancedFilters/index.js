import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  AdvancedFilterContainer,
  MoreFilter
} from './styles'
import filter from '../../assets/icons/filter.svg'

import FilterLabel from '../common/FilterLabel';
import SearchFilter from '../common/SearchFilter';
import AutocompleteSearch from '../common/AutocompleteSearch';
import MultiSelect from '../common/Multiselect';
import { PUBLISYER_TYPES } from '../../constants/AppConstants';
import { fetchSuggestions } from '../../helpers/commonHelper';

const getFilterOptions = (showPublisherFilter) => [
  { id: 1, name: "Campaign name", enabled: true },
  { id: 2, name: "Job group name", enabled: true },
  { id: 3, name: "Publisher name", enabled: showPublisherFilter },
  { id: 4, name: "Publisher type", enabled: showPublisherFilter },
];

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" },
  { title: "contains" },
  { title: "doesn't contain" },
  { title: "starts with" },
  { title: "ends with" },
]

const AdvancedFilters = ({
  className,
  onChange,
  showPublisherFilter
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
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
    setCurrentFilter(option.name)
    toggleFilterSelection(false)
    toggleExtendedFilters(true)
  }

  const handleExtendedFilterSelection = (payload) => {
    const doesExist = !!selectedFilters.find(item => item.key === payload.key)
    if (doesExist) {
      const index = selectedFilters.findIndex(item => item.key === payload.key)
      setSelectedFilters(sf => [...sf.slice(0, index), payload, ...sf.slice(index + 1)])
    } else {
      setSelectedFilters(sf => [...sf, payload])
    }
    toggleExtendedFilters(false)
  }

  const handlePublisherSelection = (selections) => {
    const doesExist = !!selectedFilters.find(item => item.key === "Publisher type")
    const entry = { key: "Publisher type", matcher: "is", value: selections.map(item => item.name).join(",") }
    if (doesExist) {
      const index = selectedFilters.findIndex(item => item.key === "Publisher type")
      setSelectedFilters(sf => [...sf.slice(0, index), entry, ...sf.slice(index + 1)])
    } else {
      setSelectedFilters(sf => [...sf, entry])
    }
    toggleExtendedFilters(false)
    setPublisherSelections(selections)
  }

  const handleRemoveFilter = (filter) => {
    setSelectedFilters(sf => sf.filter(item => item.key !== filter.key))
    if (filter.key === "Publisher type") {
      setPublisherSelections([])
    }
  }

  async function getSuggestions(search) {
    const apiResponse = await fetchSuggestions(search);
    console.log("suggestions", apiResponse.suggestions)
    setSuggestions(apiResponse.suggestions)
  }

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen)
    setClickedLabelIndex(index)
    setClickedLabel(item)
    setCurrentFilter(item.key)
  }

  const getPosition = () => {
    const nodes = [...containerRef.current?.childNodes]
    return `${nodes[clickedLabelIndex + 1].offsetLeft}px`
  }

  useEffect(() => {
    if (onChange) {
      onChange(selectedFilters)
    }
  }, [selectedFilters])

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
    console.log("getting suggestions for ", searchText)
    if (searchText.length >= 2) {
      toggleLoading(true)
      fetchData(searchText);
    }
  }, [searchText])

  useEffect(() => {
    setSelectedFilters([])
    setPublisherSelections([])
  }, [searchParams]);

  const filterOptions = getFilterOptions(showPublisherFilter).filter(
    (item) => !!item.enabled
  );

  return (
    <AdvancedFilterContainer ref={containerRef} className={className}>
      <img src={filter} alt="filter" />
      {
        selectedFilters?.map((item, index) => (
          <FilterLabel
            key={item.key}
            label={`${item.key} ${item.matcher}`}
            text={item.value}
            onClick={() => handleLabelClick(item, index)}
            onRemove={() => handleRemoveFilter(item)}
          />
        ))
      }
      {
        (selectedFilters.length !== filterOptions.length) && (
          <MoreFilter
            active={isFilterSelectionOpen || isExtendedFiltersOpen}
            onClick={() => {
              toggleFilterSelection(true)
              setClickedLabelIndex(selectedFilters.length)
              setClickedLabel(null)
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
          currentFilter !== "Publisher type"
            ?
            <AutocompleteSearch
              suggestions={suggestions}
              title={currentFilter}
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
              title={currentFilter}
              className="Multiselect"
              options={PUBLISYER_TYPES}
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
    </AdvancedFilterContainer>
  );
}

export default AdvancedFilters;