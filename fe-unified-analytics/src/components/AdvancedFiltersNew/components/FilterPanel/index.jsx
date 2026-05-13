import React, { useEffect, useMemo, useState, useRef } from "react";
import useOnClickOutside from "../../../../utils/useOnClickOutside";
import FiltersSection from "./FiltersSection";
import OptionsSection from "./OptionsSection";
import { FilterPanelContainer, PanelBody, PanelFooter, FooterButton, ApplyButton } from "./styles";
import { STRING_SEPARATOR } from "../../../../constants/AppConstants";
import { removeDuplicateAndNullOptions } from "../../../../utils/helpers";
import {
  caseInsensitiveFilterKey,
  isJobFilter,
  MULTISELECT_FILTERS,
  toFilterString,
  trimSearchQuery,
} from "../../helpers";
import useDebounce from "../../../../utils/useDebounce";

const DEFAULT_MATCHER = "is";

const mergeValues = (current = [], next = []) => {
  const result = [...current];
  const existing = new Set(current.map((item) => caseInsensitiveFilterKey(item)));
  next.forEach((item) => {
    const raw = toFilterString(item);
    if (raw === "") return;
    const key = caseInsensitiveFilterKey(raw);
    if (!existing.has(key)) {
      existing.add(key);
      result.push(raw);
    }
  });
  return result;
};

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
  onSelectedOptionsChange,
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
  const [customOptionsByFilter, setCustomOptionsByFilter] = useState({});
  const debouncedOptionsSearchText = useDebounce(optionsSearchText, 600);

  const filteredOptions = useMemo(() => {
    if (!filterOnSearchText?.trim()) return filterOptions;
    const q = filterOnSearchText.toLowerCase().trim();
    return filterOptions.filter((item) => (item.name || "").toLowerCase().includes(q));
  }, [filterOptions, filterOnSearchText]);

  const shouldShowActiveFilter = useMemo(
    () => filteredOptions?.some((f) => f.name === activeFilter?.name),
    [filteredOptions, activeFilter]
  );

  const isMultiSelectFilter = !!MULTISELECT_FILTERS?.find(
    (item) => item.name === activeFilter?.name
  );
  const currentMatcher = matcherByFilter[activeFilter?.name] ?? DEFAULT_MATCHER;
  const currentSelectedOptions = selectedOptionsByFilter[activeFilter?.name] ?? [];

  const handleFilterToggle = (filter) => {
    setActiveFilter(filter);
    setOptionsSearchText("");
    onOptionsSearchChange?.("");
    onFilterSelect?.(filter);
  };

  const options = useMemo(() => {
    if (!activeFilter) return [];
    let fetched = [];
    if (isMultiSelectFilter) {
      fetched = MULTISELECT_FILTERS.find((item) => item.name === activeFilter.name).options;
    } else {
      const list =
        isJobFilter(activeFilter) && !fetchSuggestionsFromParent ? jobSuggestions : suggestions;
      if (!Array.isArray(list)) return [];
      fetched = removeDuplicateAndNullOptions(
        list.map((item) =>
          typeof item === "object" && item !== null ? item : { value: item, name: item }
        )
      );
    }

    const customForFilter = customOptionsByFilter[activeFilter.name] ?? [];
    const customSearch = trimSearchQuery(debouncedOptionsSearchText).toLowerCase();
    const filteredCustom = customSearch
      ? customForFilter.filter((item) =>
          toFilterString(item?.value ?? item?.name ?? item)
            .toLowerCase()
            .includes(customSearch)
        )
      : customForFilter;
    const fetchedValues = new Set(
      fetched.map((item) => caseInsensitiveFilterKey(item?.value ?? item?.name ?? item))
    );
    const uniqueCustom = filteredCustom.filter(
      (item) => !fetchedValues.has(caseInsensitiveFilterKey(item?.value ?? item?.name ?? item))
    );
    const combined = [...uniqueCustom, ...fetched];
    return combined.map((item) =>
      typeof item === "object" && item !== null
        ? item
        : { value: toFilterString(item), name: toFilterString(item) }
    );
  }, [
    JSON.stringify(activeFilter),
    debouncedOptionsSearchText,
    JSON.stringify(jobSuggestions),
    JSON.stringify(suggestions),
    isMultiSelectFilter,
    JSON.stringify(customOptionsByFilter),
    fetchSuggestionsFromParent,
  ]);

  const handleOptionsSearchChange = (text) => {
    setOptionsSearchText(text);
  };

  const handleMatcherChange = (newMatcher) => {
    if (!activeFilter) return;
    setMatcherByFilter((prev) => ({ ...prev, [activeFilter.name]: newMatcher }));
  };

  const handleToggleOption = (_index, option, optionValue, displayLabel) => {
    if (!activeFilter) return;
    const valueToUse =
      optionValue ??
      (typeof option === "object" && option?.value) ??
      displayLabel ??
      String(option);

    setSelectedOptionsByFilter((prev) => {
      const current = prev[activeFilter.name] ?? [];
      const raw = toFilterString(valueToUse);
      if (raw === "") return prev;
      const key = caseInsensitiveFilterKey(raw);
      const exists = current.some((item) => caseInsensitiveFilterKey(item) === key);
      const next = exists
        ? current.filter((item) => caseInsensitiveFilterKey(item) !== key)
        : [...current, raw];
      return { ...prev, [activeFilter.name]: next };
    });
  };

  const handleCommitCustomValues = (rawText = "") => {
    if (!activeFilter) return;
    const value = toFilterString(rawText);
    const valuesToAdd = value !== "" ? [value] : [];
    if (!valuesToAdd.length) return;
    const matchedOptionValues = new Set(
      (options || []).map((item) => caseInsensitiveFilterKey(item?.value ?? item?.name ?? item))
    );
    const unmatchedValues = valuesToAdd.filter(
      (v) => !matchedOptionValues.has(caseInsensitiveFilterKey(v))
    );

    setSelectedOptionsByFilter((prev) => {
      const current = prev[activeFilter.name] ?? [];
      const merged = mergeValues(current, valuesToAdd);
      return { ...prev, [activeFilter.name]: merged };
    });

    setCustomOptionsByFilter((prev) => {
      const current = prev[activeFilter.name] ?? [];
      const merged = mergeValues(
        current.map((item) => item.value),
        unmatchedValues
      ).map((item) => ({ value: item, name: item }));
      return { ...prev, [activeFilter.name]: merged };
    });

    setOptionsSearchText("");
    onOptionsSearchChange?.("");
  };

  const handleToggleSelectAll = () => {
    if (!activeFilter || !options?.length) return;
    const allValues = options.map(
      (opt) =>
        (typeof opt === "object" && opt !== null ? (opt?.value ?? opt?.name) : opt) ?? String(opt)
    );
    setSelectedOptionsByFilter((prev) => {
      const current = prev[activeFilter.name] ?? [];
      const normalizedCurrent = current.map((item) => caseInsensitiveFilterKey(item));
      const normalizedAll = allValues.map((item) => caseInsensitiveFilterKey(item));
      const allDisplayedSelected = normalizedAll.every((item) => normalizedCurrent.includes(item));
      const next = allDisplayedSelected
        ? current.filter((item) => !normalizedAll.includes(caseInsensitiveFilterKey(item)))
        : mergeValues(current, allValues);
      return { ...prev, [activeFilter.name]: next };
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
    setCustomOptionsByFilter({});
    onOptionsSearchChange?.("");
    onFilterSelect?.(firstFilter);
  }, [isOpen, filterOptions, onFilterSelect, onOptionsSearchChange]);

  useEffect(() => {
    if (!activeFilter) return;
    setOptionsSearchText("");
    onOptionsSearchChange?.("");
  }, [activeFilter?.name, onOptionsSearchChange]);

  useEffect(() => {
    onOptionsSearchChange?.(debouncedOptionsSearchText);
  }, [debouncedOptionsSearchText, onOptionsSearchChange]);

  useEffect(() => {
    setSelectedFilters(
      filterOptions.filter((f) => (selectedOptionsByFilter[f.name] ?? []).length > 0)
    );
  }, [selectedOptionsByFilter, filterOptions]);

  useEffect(() => {
    onSelectedOptionsChange?.(selectedOptionsByFilter);
  }, [selectedOptionsByFilter, onSelectedOptionsChange]);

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
        <FiltersSection
          filteredOptions={filteredOptions}
          selectedOptionsByFilter={selectedOptionsByFilter}
          activeFilter={activeFilter}
          searchText={filterOnSearchText}
          onSearchChange={setFilterOnSearchText}
          onFilterToggle={handleFilterToggle}
          disabled={disabled}
        />
        <OptionsSection
          selectedFilter={shouldShowActiveFilter ? activeFilter : null}
          matcher={currentMatcher}
          onMatcherChange={handleMatcherChange}
          optionsSearchText={optionsSearchText}
          onOptionsSearchChange={handleOptionsSearchChange}
          onCommitCustomValues={handleCommitCustomValues}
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
        <ApplyButton type="button" disabled={!canApply} onClick={handleApply}>
          Apply
        </ApplyButton>
      </PanelFooter>
    </FilterPanelContainer>
  );
};

export default FilterPanel;
