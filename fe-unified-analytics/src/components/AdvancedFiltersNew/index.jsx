import React, { useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  AdvancedFilterContainer,
  MoreFilter,
} from "../AdvancedFilters/styles";
import { FilterContainerWithPanel } from "./styles";

import FilterLabel from "../common/FilterLabel";
import Icon from "../common/Icon";
import FilterPanel from "../FilterPanel";
import AutocompleteSearch from "../common/AutocompleteSearch";

import {
  EXPANSIONS_TYPES,
  PUBLISHER_TYPES,
  STRING_SEPARATOR,
} from "../../constants/AppConstants";
import {
  getSuggestions,
  buildParams,
  isJobFilter,
  buildJobFilterPayload,
} from "../AdvancedFilters/helpers";
import { useFetchPublishers } from "../../api/publishers";
import { useFetchJobsSuggestions } from "../../api/jobs";
import Mixpanel from "../../services/MixPanel";
import { getScreenName } from "../../utils/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const MULTISELECT_FILTERS = [
  {
    name: "Publisher type",
    placeholder: "Search publishers",
    options: PUBLISHER_TYPES,
  },
  {
    name: "Expansion status",
    placeholder: "Search expansions",
    options: EXPANSIONS_TYPES,
  },
];

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" }
];

const AdvancedFiltersNew = ({
  filters,
  className,
  disabled,
  value,
  fetchSuggestionsFromParent = false,
  suggestionsFromParent = [],
  onExternalSearchChange,
  onChange,
}) => {
  const {
    globalFilters,
    currentProduct,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
    }))
  );

  const { hierarchy } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
    }))
  );

  const [isPanelOpen, setPanelOpen] = useState(false);
  const [isAutoCompleteSearchOpen, setAutoCompleteSearchOpen] = useState(false);
  const [currentFilter, setCurrentFilter] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [multiselectSelections, setMultiselectSelections] = useState({});
  const [suggestions, setSuggestions] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [clickedLabel, setClickedLabel] = useState(null);
  const [jobSearchText, setJobSearchText] = useState("");

  const containerRef = useRef(null);

  const {
    data: { data: { data: publishers = [] } = {} } = {},
  } = useFetchPublishers(buildParams(globalFilters), buildParams(globalFilters));

  const {
    data: { data: { data: jobSuggestions = [] } = {} } = {},
    isLoading: isJobSuggestionsLoading,
  } = useFetchJobsSuggestions(
    buildJobFilterPayload(globalFilters, currentFilter, jobSearchText)
  );

  const closePanels = () => {
    setPanelOpen(false);
    setAutoCompleteSearchOpen(false);
    setClickedLabel(null);
    setCurrentFilter(null);
    setSearchText("");
    setJobSearchText("");
  };

  const openCreateFilterPanel = () => {
    setAutoCompleteSearchOpen(false);
    setClickedLabel(null);
    setCurrentFilter(null);
    setPanelOpen(true);
    setSearchText("");
    setJobSearchText("");
  };

  const openEditFilterPanel = (item) => {
    setPanelOpen(false);
    setClickedLabel(item);
    setCurrentFilter(filterOptions.find((option) => option.name === item.key));
    setAutoCompleteSearchOpen(true);
    setSearchText("");
    setJobSearchText("");
  };

  const handleExtendedFilterSelection = (payload) => {
    const doesExist = !!selectedFilters.find((item) => item.key === payload.key);

    if (doesExist) {
      const index = selectedFilters.findIndex((item) => item.key === payload.key);
      const filterValue = [
        ...selectedFilters.slice(0, index),
        payload,
        ...selectedFilters.slice(index + 1),
      ];

      onChange(filterValue);
      Mixpanel.trackEvent("Filter Applied", {
        Filters: filterValue,
        "Screen name": getScreenName(),
      });
    } else {
      onChange([...selectedFilters, payload]);
      Mixpanel.trackEvent("Filter Applied", {
        Filters: [...selectedFilters, payload],
        "Screen name": getScreenName(),
      });
    }

    closePanels();
  };

  const handleMultiselectSelection = (selections) => {
    const filterName = currentFilter.name;
    const entry = {
      key: filterName,
      matcher: "is",
      value: selections.map((item) => item.value).join(STRING_SEPARATOR),
    };
    const existing = selectedFilters.find((item) => item.key === filterName);

    if (!!existing) {
      const index = selectedFilters.findIndex((item) => item.key === filterName);
      const filterValue = [
        ...selectedFilters.slice(0, index),
        entry,
        ...selectedFilters.slice(index + 1),
      ];
      onChange(filterValue);
    } else {
      onChange([...selectedFilters, entry]);
    }

    closePanels();
  };

  const handleRemoveFilter = (filter) => {
    const filterValue = selectedFilters.filter((item) => item.key !== filter.key);
    onChange(filterValue);
  };

  const handleLabelClick = (item) => {
    openEditFilterPanel(item);
  };

  const filtersToDisplay = useMemo(() => {
    const others = selectedFilters.filter(
      (item) => !MULTISELECT_FILTERS.find((i) => i.name === item.key)
    );

    if (!Object.entries(multiselectSelections)?.length) {
      return others;
    }

    const entries = Object.entries(multiselectSelections).map(([key, itemValue]) => ({
      key,
      matcher: "is",
      value: itemValue.map((item) => item.name).join(STRING_SEPARATOR),
    }));

    return [...others, ...entries];
  }, [selectedFilters, multiselectSelections]);

  useEffect(() => {
    setSelectedFilters(value);

    const multiSelects = value.filter((item) =>
      !!MULTISELECT_FILTERS.find((i) => i.name === item.key)
    );

    if (multiSelects?.length) {
      const multiSelectValue = multiSelects.reduce((acc, item) => {
        const entry = MULTISELECT_FILTERS.find((i) => i.name === item.key);
        const options = entry.options.filter((option) =>
          item.value.split(STRING_SEPARATOR).includes(option.value)
        );

        return { ...acc, [item.key]: options };
      }, {});

      setMultiselectSelections(multiSelectValue);
    } else {
      setMultiselectSelections([]);
    }
  }, [value]);

  useEffect(() => {
    const fetchSuggestions = async (search) => {
      if (!currentFilter) {
        setSuggestions([]);
        setJobSearchText("");
        return;
      }

      if (isJobFilter(currentFilter)) {
        setJobSearchText(search);
        return;
      }

      setJobSearchText("");

      try {
        const suggestionsFromApi = await getSuggestions({
          globalFilters,
          currentFilter,
          search,
          hierarchyData: hierarchy,
          publishers,
          product: currentProduct,
        });
        setSuggestions(suggestionsFromApi);
      } catch (error) {
        console.log(error);
      }
    };

    if (currentFilter) {
      const nextSearchText = searchText || "";

      if (!fetchSuggestionsFromParent) {
        fetchSuggestions(nextSearchText);
      } else {
        onExternalSearchChange?.({ filter: currentFilter, searchText: nextSearchText });
      }
    } else {
      setSuggestions([]);
    }
  }, [
    searchText,
    JSON.stringify(hierarchy),
    JSON.stringify(globalFilters),
    currentFilter,
    currentProduct,
    fetchSuggestionsFromParent,
    onExternalSearchChange,
  ]);

  useEffect(() => {
    if (!!fetchSuggestionsFromParent && !!suggestionsFromParent?.length) {
      setSuggestions(suggestionsFromParent);
      setSearchText("");
    }
  }, [fetchSuggestionsFromParent, suggestionsFromParent]);

  const filterOptions = useMemo(
    () => filters?.filter((item) => !!item.enabled) || [],
    [filters]
  );

  const shouldShowCreateFilterPanel =
    isPanelOpen && !isAutoCompleteSearchOpen && !clickedLabel;
  const shouldShowEditAutoCompleteSearch =
    isAutoCompleteSearchOpen && !!clickedLabel;

  if (!filters?.length) return null;
  return (
    <AdvancedFilterContainer className={className}>
      <Icon name="filter" alt="filter" className="FilterIcon" height="24" width="16" />
      <FilterContainerWithPanel ref={containerRef}>
        {filtersToDisplay?.map((item, index) => (
          <FilterLabel
            key={item.key}
            label={`${item.key} ${item.matcher}`}
            text={item.value}
            disabled={disabled}
            onClick={() => handleLabelClick(item, index)}
            onRemove={() => handleRemoveFilter(item)}
          />
        ))}

        {selectedFilters.length !== filterOptions.length && (
          <MoreFilter
            active={shouldShowCreateFilterPanel || shouldShowEditAutoCompleteSearch}
            disabled={disabled}
            onClick={() => {
              if (!disabled) {
                openCreateFilterPanel();
                Mixpanel.trackEvent(
                  `${filtersToDisplay?.length >= 1 ? "More" : "Add"} Filters Clicked`,
                  { "Screen name": getScreenName() }
                );
              }
            }}
          >
            + {filtersToDisplay?.length >= 1 ? "More" : "Add"} filters
          </MoreFilter>
        )}

        {shouldShowCreateFilterPanel && (
          <FilterPanel
            isOpen={shouldShowCreateFilterPanel}
            onClose={closePanels}
            filterOptions={filterOptions}
            initialFilter={clickedLabel}
            multiselectFiltersConfig={MULTISELECT_FILTERS}
            isJobFilter={isJobFilter}
            suggestions={suggestions}
            jobSuggestions={jobSuggestions}
            isJobSuggestionsLoading={isJobSuggestionsLoading}
            optionsSearchText={
              isJobFilter(currentFilter) ? jobSearchText : searchText
            }
            onOptionsSearchChange={(text) => {
              if (isJobFilter(currentFilter)) {
                setJobSearchText(text);
              } else {
                setSearchText(text);
              }
            }}
            onFilterSelect={setCurrentFilter}
            onApply={handleExtendedFilterSelection}
            onApplyMultiselect={handleMultiselectSelection}
            fetchSuggestionsFromParent={fetchSuggestionsFromParent}
            disabled={disabled}
          />
        )}

        {shouldShowEditAutoCompleteSearch && (
          !MULTISELECT_FILTERS.find((item) => item.name === currentFilter?.name) ? (
            <AutocompleteSearch
              suggestions={
                isJobFilter(currentFilter) && !fetchSuggestionsFromParent
                  ? jobSuggestions
                  : suggestions
              }
              title={currentFilter?.name}
              filters={EXTENDED_FILTERS}
              selected={clickedLabel}
              suggestionsEnabled={currentFilter?.suggestionsEnabled}
              isLoading={isJobSuggestionsLoading}
              onClose={closePanels}
              onSubmit={handleExtendedFilterSelection}
              onTextChange={(text) => setSearchText(text)}
              onSelect={() => {}}
              data-filter-panel
            />
          ) : null
        )}
      </FilterContainerWithPanel>
    </AdvancedFilterContainer>
  );
};

export default AdvancedFiltersNew;
