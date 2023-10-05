import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  AdvancedFilterContainer,
  MoreFilter,
  FilterContainer,
  FilterIcon
} from './styles'
// import filter from '../../assets/icons/filter.svg'

import FilterLabel from '../common/FilterLabel';
import SearchFilter from '../common/SearchFilter';
import AutocompleteSearch from '../common/AutocompleteSearch';
import MultiSelect from '../common/Multiselect';
import Icon from '../common/Icon';
import {
  PUBLISHER_TYPES,
  STRING_SEPARATOR,
  VIEW_ADVANCEDFILTERS_MAP
} from '../../constants/AppConstants';
import { fetchSuggestions } from '../../helpers/commonHelper';
import { buildPayload, parseSuggestions } from './helpers';

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" },
  { title: "contains" },
  { title: "doesn't contain" },
  { title: "starts with" },
  { title: "ends with" },
]

const AdvancedFilters = ({
  filters,
  view,
  cifDimensions,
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
    setCurrentFilter(option.name)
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
    field = filters?.find(item => item.name === currentFilter)?.field
    if (field.includes("cif")) {
      const opt = cifDimensions.find(item => item.id === currentFilter)
      field = opt.key
      filterKey = opt.key
    } else {
      filterKey = field
    }
    const payload = buildPayload({
      filters: params,
      view,
      parserMap: VIEW_ADVANCEDFILTERS_MAP[view],
      field,
      filterKey,
      term: search
    })
    const apiResponse = await fetchSuggestions(payload);
    setSuggestions(parseSuggestions(apiResponse, field))
  }

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen)
    setClickedLabelIndex(index)
    setClickedLabel(item)
    setCurrentFilter(item.key)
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
      <Icon name="filter" alt="filter" />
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