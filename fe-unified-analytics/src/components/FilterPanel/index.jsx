import React, { useEffect, useMemo, useState } from "react";
import { useRef } from "react";
import useOnClickOutside from "../../utils/useOnClickOutside";
import FilterOnSection from "./FilterOnSection";
import OptionsSection from "./OptionsSection";
import {
  FilterPanelContainer,
  PanelBody,
  PanelFooter,
  FooterButton,
  ApplyButton,
} from "./styles";
import { STRING_SEPARATOR } from "../../constants/AppConstants";

const DEFAULT_MATCHER = "is";

const FilterPanel = ({
  isOpen,
  onClose,
  filterOptions,
  initialFilter,
  multiselectFiltersConfig,
  isJobFilter,
  suggestions,
  jobSuggestions,
  isJobSuggestionsLoading,
  optionsSearchText,
  onOptionsSearchChange,
  onFilterSelect,
  onApply,
  onApplyMultiselect,
  fetchSuggestionsFromParent,
  disabled,
}) => {
  const panelRef = useRef(null);
  const [filterOnSearchText, setFilterOnSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [matcher, setMatcher] = useState(DEFAULT_MATCHER);
  const [pendingSelections, setPendingSelections] = useState([]);

  const handleFilterSelect = (filter) => {
    setSelectedFilter(filter);
    onFilterSelect?.(filter);
  };

  const multiselectConfig = useMemo(
    () =>
      selectedFilter
        ? multiselectFiltersConfig?.find((c) => c.name === selectedFilter.name)
        : null,
    [selectedFilter, multiselectFiltersConfig]
  );
  const isMultiselectFilter = !!multiselectConfig;

  const options = useMemo(() => {
    if (!selectedFilter) return [];
    if (isMultiselectFilter && multiselectConfig?.options) {
      const opts = multiselectConfig.options;
      if (!optionsSearchText?.trim()) return opts;
      const q = optionsSearchText.toLowerCase().trim();
      return opts.filter(
        (item) =>
          (item.name || item.value || "").toLowerCase().includes(q)
      );
    }
    const list = isJobFilter(selectedFilter) ? jobSuggestions : suggestions;
    if (!Array.isArray(list)) return [];
    return list.map((item) =>
      typeof item === "object" && item !== null ? item : { value: item, name: item }
    );
  }, [
    selectedFilter,
    isMultiselectFilter,
    multiselectConfig,
    optionsSearchText,
    jobSuggestions,
    suggestions,
    isJobFilter,
  ]);

  useEffect(() => {
    if (!isOpen) return;
    if (initialFilter) {
      const filter = filterOptions?.find((f) => f.name === initialFilter.key);
      setSelectedFilter(filter || null);
      setMatcher(initialFilter.matcher || DEFAULT_MATCHER);
      setPendingSelections(
        initialFilter.value ? initialFilter.value.split(STRING_SEPARATOR) : []
      );
    } else {
      setSelectedFilter(null);
      setMatcher(DEFAULT_MATCHER);
      setPendingSelections([]);
    }
    setFilterOnSearchText("");
    onOptionsSearchChange("");
  }, [isOpen, initialFilter?.key]);

  useEffect(() => {
    if (!isOpen) return;
    whenSelectedFilterChanges();
  }, [selectedFilter?.name]);

  function whenSelectedFilterChanges() {
    if (!selectedFilter) {
      setPendingSelections([]);
      setMatcher(DEFAULT_MATCHER);
      onOptionsSearchChange("");
      return;
    }
    if (initialFilter && initialFilter.key === selectedFilter.name) {
      setMatcher(initialFilter.matcher || DEFAULT_MATCHER);
      setPendingSelections(
        initialFilter.value ? initialFilter.value.split(STRING_SEPARATOR) : []
      );
    } else {
      setPendingSelections([]);
      setMatcher(DEFAULT_MATCHER);
    }
    onOptionsSearchChange("");
  }

  useOnClickOutside(panelRef, () => {
    if (isOpen) onClose();
  });

  const handleToggleOption = (keyValue, option, optionValue, displayLabel) => {
    const valueToUse =
      optionValue ??
      (typeof option === "object" && option?.value) ??
      displayLabel ??
      String(option);
  
    setPendingSelections((prev) =>
      prev.some((item) => item.keyValue === keyValue)
        ? prev.filter((item) => item.keyValue !== keyValue)
        : [...prev, { keyValue, value: valueToUse, label: displayLabel }]
    );
  };

  const handleApply = () => {
    if (!selectedFilter) return;
    if (isMultiselectFilter) {
      const optionObjects = multiselectConfig.options.filter((opt) =>
        pendingSelections.includes(opt.value ?? opt.name)
      );
      onApplyMultiselect(optionObjects);
    } else {
      onApply({
        key: selectedFilter.name,
        matcher,
        value: pendingSelections.join(STRING_SEPARATOR),
      });
    }
    onClose();
  };

  const canApply =
    selectedFilter &&
    pendingSelections.length > 0 &&
    (isMultiselectFilter || true);

  if (!isOpen) return null;

  return (
    <FilterPanelContainer ref={panelRef} data-filter-panel>
      <PanelBody>
        <FilterOnSection
          filterOptions={filterOptions}
          selectedFilter={selectedFilter}
          searchText={filterOnSearchText}
          onSearchChange={setFilterOnSearchText}
          onFilterSelect={handleFilterSelect}
          disabled={disabled}
        />
        <OptionsSection
          selectedFilter={selectedFilter}
          matcher={matcher}
          onMatcherChange={setMatcher}
          optionsSearchText={optionsSearchText}
          onOptionsSearchChange={onOptionsSearchChange}
          options={options}
          selectedValues={pendingSelections}
          onToggleOption={handleToggleOption}
          isLoading={!isMultiselectFilter && isJobSuggestionsLoading}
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
