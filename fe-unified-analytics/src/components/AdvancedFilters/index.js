import React, { useEffect, useMemo, useRef, useState } from 'react';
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
import { PUBLISHER_TYPES, LOOKER_FILTER_KEYS, STRING_SEPARATOR, UNIFIED_ANALYTICS_SUGGESTIONS_MODEL, UNIFIED_ANALYTICS_ORIGIN } from '../../constants/AppConstants';
import { fetchSuggestions } from '../../helpers/commonHelper';

const getFilterOptions = (showPublisherFilter = true) => [
  { id: 1, name: "Campaign name", enabled: true, field: "campaign_info.campaign_name" },
  { id: 2, name: "Job group name", enabled: true, field: "jg_info.job_group_name" },
  { id: 3, name: "Publisher name", enabled: showPublisherFilter, field: "view_combined_event.final_publisher_name" },
  { id: 4, name: "Publisher type", enabled: showPublisherFilter, field: "view_combined_event.publisher_bid_type" },
];

const GLOBAL_FILTERS_SUGGESTIONS_MAP = {
  [LOOKER_FILTER_KEYS.AGENCY_ID]: "f[view_combined_event.agencyid]",
  [LOOKER_FILTER_KEYS.CLIENT_ID]: "f[view_combined_event.clientid]",
  [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "f[view_combined_event.campaignid]",
  [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "f[view_combined_event.jobgroupid]",
}

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" },
  { title: "contains" },
  { title: "doesn't contain" },
  { title: "starts with" },
  { title: "ends with" },
]

const getModel = () => {
  const model =
    UNIFIED_ANALYTICS_SUGGESTIONS_MODEL[window.location.origin] ||
    UNIFIED_ANALYTICS_SUGGESTIONS_MODEL[UNIFIED_ANALYTICS_ORIGIN.STAGING];
  return model;
};

const usePrevQueryParams = (params) => {
  const prevQuerycRef = useRef(params)
  useEffect(() => {
    prevQuerycRef.current = params
  }, [params])

  return prevQuerycRef.current
}

const AdvancedFilters = ({
  className,
  disabled,
  value,
  onChange,
  showPublisherFilter
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let prevQuery = usePrevQueryParams(Object.fromEntries([...searchParams]))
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
    const {
      [LOOKER_FILTER_KEYS.AGENCY_ID]: agencyId = "",
      [LOOKER_FILTER_KEYS.CLIENT_ID]: clientId = "",
      [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: campaignId = "",
      [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: jobGroupId = "",
    } = params || {};
    const final = {
      ...(!!agencyId && { [GLOBAL_FILTERS_SUGGESTIONS_MAP[LOOKER_FILTER_KEYS.AGENCY_ID]]: agencyId }),
      ...(!!clientId && { [GLOBAL_FILTERS_SUGGESTIONS_MAP[LOOKER_FILTER_KEYS.CLIENT_ID]]: clientId }),
      ...(!!campaignId && { [GLOBAL_FILTERS_SUGGESTIONS_MAP[LOOKER_FILTER_KEYS.CAMPAIGN_ID]]: campaignId }),
      ...(!!jobGroupId && { [GLOBAL_FILTERS_SUGGESTIONS_MAP[LOOKER_FILTER_KEYS.JOB_GROUP_ID]]: jobGroupId }),
    }
    const queryParams = {
      term: search,
      ...final
    }
    const model = getModel()
    const field = getFilterOptions().find(item => item.name === currentFilter).field
    const apiResponse = await fetchSuggestions(model, field, queryParams);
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
    if (searchText.length >= 2) {
      console.log("getting suggestions for ", searchText)
      toggleLoading(true)
      fetchData(searchText);
    }
  }, [searchText])

  const filterOptions = getFilterOptions(showPublisherFilter).filter(
    (item) => !!item.enabled
  );

  return (
    <AdvancedFilterContainer ref={containerRef} className={className}>
      <img src={filter} alt="filter" />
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
    </AdvancedFilterContainer>
  );
}

export default AdvancedFilters;