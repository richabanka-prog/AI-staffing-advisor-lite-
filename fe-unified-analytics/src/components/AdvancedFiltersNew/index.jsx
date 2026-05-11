import React, { useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { AdvancedFilterContainer, MoreFilter } from "../AdvancedFilters/styles";
import { FilterContainerWithPanel } from "./styles";

import FilterLabel from "../common/FilterLabel";
import Icon from "../common/Icon";
import FilterPanel from "./components/FilterPanel";
import AutocompleteSearch from "./components/AutocompleteSearch";

import { useFetchPublishers } from "../../api/publishers";
import { useFetchJobsSuggestions } from "../../api/jobs";
import Mixpanel from "../../services/MixPanel";
import { getScreenName, removeDuplicateAndNullOptions } from "../../utils/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { STRING_SEPARATOR } from "../../constants/AppConstants";
import {
  caseInsensitiveFilterKey,
  getSuggestions,
  buildParams,
  buildJobFilterPayload,
  isJobFilter,
  MULTISELECT_FILTERS,
  EXTENDED_FILTERS,
  getPanelPosition,
} from "./helpers";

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
  const { globalFilters, currentProduct } = useGlobalFiltersStore(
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

  const filterOptions = useMemo(() => filters?.filter((item) => !!item.enabled) || [], [filters]);

  const selectedFilters = value ?? [];

  const availableFilterOptions = useMemo(
    () => filterOptions.filter((f) => !selectedFilters.some((s) => s.key === f.name)),
    [filterOptions, selectedFilters]
  );

  const [panelMode, setPanelMode] = useState(null);
  const [currentFilter, setCurrentFilter] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [optionsSearchText, setOptionsSearchText] = useState("");
  const [clickedLabel, setClickedLabel] = useState(null);
  const [clickedLabelIndex, setClickedLabelIndex] = useState(0);
  const [panelSelectedOptions, setPanelSelectedOptions] = useState({});

  const effectiveFilterValues = useMemo(() => {
    const fromApplied = selectedFilters.reduce((acc, filter) => {
      if (filter.value) {
        acc[filter.key] = filter.value.split(STRING_SEPARATOR).filter((segment) => segment !== "");
      }
      return acc;
    }, {});
    return { ...fromApplied, ...panelSelectedOptions };
  }, [selectedFilters, panelSelectedOptions]);

  const containerRef = useRef(null);

  const { data: { data: { data: publishers = [] } = {} } = {} } = useFetchPublishers(
    buildParams(globalFilters),
    buildParams(globalFilters)
  );

  const {
    data: { data: { data: jobSuggestions = [] } = {} } = {},
    isLoading: isJobSuggestionsLoading,
  } = useFetchJobsSuggestions(
    isJobFilter(currentFilter) && !fetchSuggestionsFromParent
      ? buildJobFilterPayload(globalFilters, currentFilter, optionsSearchText)
      : null
  );

  const closePanels = () => {
    setPanelMode(null);
    setClickedLabel(null);
    setCurrentFilter(null);
    setOptionsSearchText("");
    setPanelSelectedOptions({});
  };

  const openCreateFilterPanel = () => {
    setClickedLabel(null);
    setCurrentFilter(null);
    setPanelMode("create");
    setOptionsSearchText("");
    setPanelSelectedOptions({});
  };

  const openEditFilterPanel = (item, index) => {
    setClickedLabel(item);
    setClickedLabelIndex(index);
    setCurrentFilter(filterOptions.find((option) => option.name === item.key));
    setPanelMode("edit");
    setOptionsSearchText("");
  };

  const filtersToDisplay = useMemo(() => {
    const multiSelectOptionsByFilter = MULTISELECT_FILTERS.reduce((acc, filter) => {
      acc[filter.name] = (filter.options || []).reduce((optMap, option) => {
        optMap[String(option.value)] = option.name ?? String(option.value);
        return optMap;
      }, {});
      return acc;
    }, {});

    return selectedFilters.map((item) => {
      const valueMap = multiSelectOptionsByFilter[item.key];
      if (!valueMap) return { ...item, displayValue: item.value };

      const displayValue = String(item.value ?? "")
        .split(STRING_SEPARATOR)
        .map((segment) => valueMap[segment] ?? segment)
        .filter((segment) => segment !== "")
        .join(STRING_SEPARATOR);

      return { ...item, displayValue };
    });
  }, [selectedFilters]);

  const handleFilterOptionsSelection = (payloads) => {
    if (!payloads?.length) return;

    let newFilters = [...selectedFilters];
    payloads.forEach((payload) => {
      const existingIndex = newFilters.findIndex((item) => item.key === payload.key);
      if (existingIndex >= 0) {
        newFilters = [
          ...newFilters.slice(0, existingIndex),
          payload,
          ...newFilters.slice(existingIndex + 1),
        ];
      } else {
        newFilters = [...newFilters, payload];
      }
    });

    onChange(newFilters);
    Mixpanel.trackEvent("Filter Applied", {
      Filters: newFilters,
      "Screen name": getScreenName(),
    });
    closePanels();
  };

  const handleRemoveFilter = (filter) => {
    const filterValue = selectedFilters.filter((item) => item.key !== filter.key);
    onChange(filterValue);
  };

  const handleLabelClick = (item, index) => {
    openEditFilterPanel(item, index);
  };

  useEffect(() => {
    const fetchSuggestions = async (search) => {
      if (!currentFilter) {
        setSuggestions([]);
        return;
      }

      if (isJobFilter(currentFilter)) {
        return;
      }

      try {
        const suggestionsFromApi = await getSuggestions({
          globalFilters,
          currentFilter,
          search,
          hierarchyData: hierarchy,
          publishers,
          product: currentProduct,
          selectedFilterValues: effectiveFilterValues,
        });
        setSuggestions(suggestionsFromApi);
      } catch (error) {
        console.log(error);
      }
    };

    if (currentFilter) {
      const nextSearchText = optionsSearchText || "";

      if (!fetchSuggestionsFromParent) {
        fetchSuggestions(nextSearchText);
      } else {
        onExternalSearchChange?.({ filter: currentFilter, searchText: nextSearchText });
      }
    } else {
      setSuggestions([]);
    }
  }, [
    optionsSearchText,
    JSON.stringify(hierarchy),
    JSON.stringify(globalFilters),
    JSON.stringify(effectiveFilterValues),
    JSON.stringify(currentFilter),
    JSON.stringify(currentProduct),
    fetchSuggestionsFromParent,
    JSON.stringify(onExternalSearchChange),
  ]);

  useEffect(() => {
    if (!!fetchSuggestionsFromParent) {
      setSuggestions(Array.isArray(suggestionsFromParent) ? suggestionsFromParent : []);
    }
  }, [fetchSuggestionsFromParent, JSON.stringify(suggestionsFromParent)]);

  const shouldShowCreateFilterPanel = panelMode === "create";
  const shouldShowEditAutoCompleteSearch = panelMode === "edit" && !!clickedLabel;

  if (!filters?.length) return null;

  const getSuggestionsForFilter = (filter) => {
    if (!filter?.name) return [];
    let list = [];
    if (MULTISELECT_FILTERS?.find((item) => item.name === filter.name)) {
      list = MULTISELECT_FILTERS.find((item) => item.name === filter.name).options;
    } else if (isJobFilter(filter) && !fetchSuggestionsFromParent) {
      list = removeDuplicateAndNullOptions(jobSuggestions);
    } else {
      list = removeDuplicateAndNullOptions(suggestions);
    }
    if (!list?.length || !String(clickedLabel?.value ?? "").length) return list;
    // Keeping the selected values at top for AutoCompleteSearch
    const selectedValues = clickedLabel.value
      .split(STRING_SEPARATOR)
      .filter((segment) => segment !== "")
      .map((v) => caseInsensitiveFilterKey(v));
    if (!selectedValues.length) return list;
    const getVal = (opt) => {
      const v =
        typeof opt === "object" && opt != null ? (opt.value ?? opt.name ?? "") : String(opt);
      return caseInsensitiveFilterKey(v);
    };
    const isSelected = (opt) => selectedValues.includes(getVal(opt));
    const selected = list.filter(isSelected);
    const unselected = list.filter((opt) => !isSelected(opt));
    return [...selected, ...unselected];
  };

  return (
    <AdvancedFilterContainer className={className}>
      <Icon name="filter" alt="filter" className="FilterIcon" height="24" width="16" />
      <FilterContainerWithPanel ref={containerRef}>
        {filtersToDisplay?.map((item, index) => (
          <FilterLabel
            key={item.key}
            label={`${item.key} ${item.matcher}`}
            text={item.displayValue ?? item.value}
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
                setClickedLabelIndex(selectedFilters?.length ?? 0);
                openCreateFilterPanel();
                Mixpanel.trackEvent(
                  `${selectedFilters?.length >= 1 ? "More" : "Add"} Filters Clicked`,
                  { "Screen name": getScreenName() }
                );
              }
            }}
          >
            + {selectedFilters?.length >= 1 ? "More" : "Add"} filters
          </MoreFilter>
        )}

        {shouldShowCreateFilterPanel && (
          <FilterPanel
            isOpen={shouldShowCreateFilterPanel}
            style={{ left: `${getPanelPosition(containerRef, clickedLabelIndex).left}px` }}
            onClose={closePanels}
            filterOptions={availableFilterOptions}
            suggestions={suggestions}
            jobSuggestions={jobSuggestions}
            fetchSuggestionsFromParent={fetchSuggestionsFromParent}
            isJobSuggestionsLoading={isJobSuggestionsLoading}
            onOptionsSearchChange={setOptionsSearchText}
            onFilterSelect={setCurrentFilter}
            onSelectedOptionsChange={setPanelSelectedOptions}
            onApply={(payloads) => handleFilterOptionsSelection(payloads)}
            disabled={disabled}
          />
        )}

        {shouldShowEditAutoCompleteSearch && (
          <AutocompleteSearch
            suggestions={getSuggestionsForFilter(currentFilter)}
            title={currentFilter?.name}
            displayKey="name"
            valueKey="value"
            filters={EXTENDED_FILTERS}
            selected={clickedLabel}
            suggestionsEnabled={currentFilter?.suggestionsEnabled}
            isLoading={isJobSuggestionsLoading}
            onClose={closePanels}
            onSubmit={(payload) => handleFilterOptionsSelection([payload])}
            onTextChange={setOptionsSearchText}
            style={{ left: `${getPanelPosition(containerRef, clickedLabelIndex).left}px` }}
            data-filter-panel
          />
        )}
      </FilterContainerWithPanel>
    </AdvancedFilterContainer>
  );
};

export default AdvancedFiltersNew;
