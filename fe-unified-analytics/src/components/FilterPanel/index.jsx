import React, { useEffect, useMemo, useState, useRef } from "react";
import useOnClickOutside from "../../utils/useOnClickOutside";
import FilterOnSection from "./FiltersSection";
import OptionsSection from "./OptionsSection";
import {
  FilterPanelContainer,
  PanelBody,
  PanelFooter,
  FooterButton,
  ApplyButton,
} from "./styles";
import { STRING_SEPARATOR } from "../../constants/AppConstants";
import { removeDuplicateOptions } from "../../utils/helpers";
import { MULTISELECT_FILTERS } from "../AdvancedFilters";
import { isJobFilter } from "../AdvancedFiltersNew/helpers";

const DEFAULT_MATCHER = "is";

const FilterPanel = ({
  isOpen,
  onClose,
  filterOptions,
  style,
  suggestions,
  jobSuggestions,
  isJobSuggestionsLoading,
  fetchSuggestionsFromParent,
  onOptionsSearchChange,
  onFilterSelect,
  onApply,
  disabled,
}) => {
  const panelRef = useRef(null);
  const [filterOnSearchText, setFilterOnSearchText] = useState("");
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [activeFilter, setActiveFilter] = useState(null);
  const [selectedOptionsByFilter, setSelectedOptionsByFilter] = useState({});
  const [matcherByFilter, setMatcherByFilter] = useState({});
  const [optionsSearchText, setOptionsSearchText] = useState("");

  const displayFilter = activeFilter;
  const isMultiSelectFilter = !!MULTISELECT_FILTERS?.find((item) => item.name === displayFilter?.name);
  const currentMatcher = matcherByFilter[displayFilter?.name] ?? DEFAULT_MATCHER;
  const currentSelectedOptions = selectedOptionsByFilter[displayFilter?.name] ?? [];


  const handleFilterToggle = (filter) => {
    setActiveFilter(filter);
    setOptionsSearchText("");
    onOptionsSearchChange?.("");
    onFilterSelect?.(filter);
  };

  const options = useMemo(() => {
    if (!displayFilter) return [];
    if (isMultiSelectFilter) {
      const opts = MULTISELECT_FILTERS.find((item) => item.name === displayFilter.name).options;
      return opts;
    }
    const list = (isJobFilter(displayFilter) && !fetchSuggestionsFromParent) ? jobSuggestions : suggestions;
    if (!Array.isArray(list)) return [];
    const mapped = list.map((item) =>
      typeof item === "object" && item !== null ? item : { value: item, name: item }
    );
    return removeDuplicateOptions(mapped);
  }, [
    displayFilter,
    optionsSearchText,
    jobSuggestions,
    suggestions,
    isMultiSelectFilter,
  ]);
  
  const handleOptionsSearchChange = (text) => {
    setOptionsSearchText(text);
    onOptionsSearchChange?.(text);
  };

  const handleMatcherChange = (newMatcher) => {
    if (!displayFilter) return;
    setMatcherByFilter((prev) => ({ ...prev, [displayFilter.name]: newMatcher }));
  };

  const handleToggleOption = (_index, option, optionValue, displayLabel) => {
    if (!displayFilter) return;
    const valueToUse =
      optionValue ??
      (typeof option === "object" && option?.value) ??
      displayLabel ??
      String(option);

    setSelectedOptionsByFilter((prev) => {
      const current = prev[displayFilter.name] ?? [];
      const next = current.includes(valueToUse)
        ? current.filter((v) => v !== valueToUse)
        : [...current, valueToUse];
      return { ...prev, [displayFilter.name]: next };
    });
  };

  const handleToggleSelectAll = () => {
    if (!displayFilter || !options?.length) return;
    const allValues = options.map((opt) =>
      (typeof opt === "object" && opt !== null ? opt?.value ?? opt?.name : opt) ?? String(opt)
    );
    setSelectedOptionsByFilter((prev) => {
      const current = prev[displayFilter.name] ?? [];
      const allDisplayedSelected = allValues.every((val) => current.includes(val));
      const next = allDisplayedSelected
        ? current.filter((v) => !allValues.includes(v))
        : [...new Set([...current, ...allValues])];
      return { ...prev, [displayFilter.name]: next };
    });
  };

  const handleApply = () => {
    const payloads = selectedFilters
      .map((filter) => {
        const opts = selectedOptionsByFilter[filter.name] ?? [];
        if (opts.length === 0) return null;
        const matcherVal = matcherByFilter[filter.name] ?? DEFAULT_MATCHER;
        return {
          key: filter.name,
          matcher: matcherVal,
          value: opts.join(STRING_SEPARATOR),
        };
      })
      .filter(Boolean);

    if (payloads.length === 0) return;

    onApply?.(payloads);
    onClose();
  };


  useEffect(() => {
    if (!isOpen) return;
    const firstFilter = filterOptions?.[0] ?? null;
    setSelectedFilters([]);
    setActiveFilter(firstFilter);
    setSelectedOptionsByFilter({});
    setMatcherByFilter({});
    setFilterOnSearchText("");
    setOptionsSearchText("");
    onOptionsSearchChange?.("");
    onFilterSelect?.(firstFilter);
  }, [isOpen, filterOptions, onFilterSelect, onOptionsSearchChange]);

  useEffect(() => {
    if (!displayFilter) return;
    setOptionsSearchText("");
    onOptionsSearchChange?.("");
  }, [displayFilter?.name]);

  useEffect(() => {
    setSelectedFilters(
      filterOptions.filter((f) => (selectedOptionsByFilter[f.name] ?? []).length > 0)
    );
  }, [selectedOptionsByFilter, filterOptions]);

  useOnClickOutside(panelRef, () => {
    if (isOpen) onClose();
  });

  const canApply =
    selectedFilters.length > 0 &&
    selectedFilters.every((f) => (selectedOptionsByFilter[f.name] ?? []).length > 0);

  if (!isOpen) return null;

  return (
    <FilterPanelContainer ref={panelRef} data-filter-panel style={style}>
      <PanelBody>
        <FilterOnSection
          filterOptions={filterOptions}
          selectedOptionsByFilter={selectedOptionsByFilter}
          activeFilter={activeFilter}
          searchText={filterOnSearchText}
          onSearchChange={setFilterOnSearchText}
          onFilterToggle={handleFilterToggle}
          disabled={disabled}
        />
        <OptionsSection
          selectedFilter={displayFilter}
          matcher={currentMatcher}
          onMatcherChange={handleMatcherChange}
          optionsSearchText={optionsSearchText}
          onOptionsSearchChange={handleOptionsSearchChange}
          options={options}
          selectedValues={currentSelectedOptions}
          onToggleOption={handleToggleOption}
          onToggleSelectAll={handleToggleSelectAll}
          isLoading={!isMultiSelectFilter && isJobSuggestionsLoading}
          showBanner={true}
        />
      </PanelBody>
      <PanelFooter>
        <FooterButton type="button" onClick={onClose}>
          Cancel
        </FooterButton>
        <ApplyButton
          type="button"
          disabled={!canApply}
          onClick={handleApply}
        >
          Apply
        </ApplyButton>
      </PanelFooter>
    </FilterPanelContainer>
  );
};

export default FilterPanel;
