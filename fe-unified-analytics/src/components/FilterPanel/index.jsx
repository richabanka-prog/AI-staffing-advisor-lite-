import React, { useEffect, useMemo, useState } from "react";
import { useRef } from "react";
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

const DEFAULT_MATCHER = "is";

const FilterPanel = ({
  isOpen,
  onClose,
  filterOptions,
  style,
  multiselectFiltersConfig,
  isJobFilter,
  suggestions,
  jobSuggestions,
  isJobSuggestionsLoading,
  onOptionsSearchChange,
  onFilterSelect,
  onApply,
  onApplyMultiselect,
  disabled,
}) => {
  const panelRef = useRef(null);
  const [filterOnSearchText, setFilterOnSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [matcher, setMatcher] = useState(DEFAULT_MATCHER);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [optionsSearchText, setOptionsSearchText] = useState("");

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
      let opts = multiselectConfig.options;
      if (optionsSearchText?.trim()) {
        const q = optionsSearchText.toLowerCase().trim();
        opts = opts.filter(
          (item) =>
            (item.name || item.value || "").toLowerCase().includes(q)
        );
      }
      return removeDuplicateOptions(opts);
    }
    const list = isJobFilter(selectedFilter) ? jobSuggestions : suggestions;
    if (!Array.isArray(list)) return [];
    const mapped = list.map((item) =>
      typeof item === "object" && item !== null ? item : { value: item, name: item }
    );
    return removeDuplicateOptions(mapped);
  }, [
    selectedFilter,
    isMultiselectFilter,
    multiselectConfig,
    optionsSearchText,
    jobSuggestions,
    suggestions,
    isJobFilter,
  ]);

  const handleOptionsSearchChange = (text) => {
    setOptionsSearchText(text);
    onOptionsSearchChange?.(text);
  };

  useEffect(() => {
    if (!isOpen) return;
    setSelectedFilter(null);
    setMatcher(DEFAULT_MATCHER);
    setSelectedOptions([]);
    setFilterOnSearchText("");
    setOptionsSearchText("");
    onOptionsSearchChange?.("");
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    whenSelectedFilterChanges();
  }, [selectedFilter?.name]);

  function whenSelectedFilterChanges() {
    if (!selectedFilter) {
      setSelectedOptions([]);
      setMatcher(DEFAULT_MATCHER);
      setOptionsSearchText("");
      onOptionsSearchChange?.("");
      return;
    }
    setSelectedOptions([]);
    setMatcher(DEFAULT_MATCHER);
    setOptionsSearchText("");
    onOptionsSearchChange?.("");
  }

  useOnClickOutside(panelRef, () => {
    if (isOpen) onClose();
  });

  const handleToggleOption = (_index, option, optionValue, displayLabel) => {
    const valueToUse =
      optionValue ??
      (typeof option === "object" && option?.value) ??
      displayLabel ??
      String(option);

    setSelectedOptions((prev) =>
      prev.includes(valueToUse)
        ? prev.filter((v) => v !== valueToUse)
        : [...prev, valueToUse]
    );
  };

  const handleApply = () => {
    if (!selectedFilter) return;
    if (isMultiselectFilter) {
      const optionObjects = multiselectConfig.options.filter((opt) =>
        selectedOptions.includes(opt.value ?? opt.name)
      );
      onApplyMultiselect(optionObjects);
    } else {
      onApply({
        key: selectedFilter.name,
        matcher,
        value: selectedOptions.join(STRING_SEPARATOR),
      });
    }
    onClose();
  };

  const canApply =
    selectedFilter &&
    selectedOptions.length > 0 &&
    (isMultiselectFilter || true);

  if (!isOpen) return null;

  return (
    <FilterPanelContainer ref={panelRef} data-filter-panel style={style}>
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
          onOptionsSearchChange={handleOptionsSearchChange}
          options={options}
          selectedValues={selectedOptions}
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
