import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  AutocompleteContainer,
  Header,
  Title,
  Body,
  Footer,
  Submit,
  Banner,
  ControlsRow,
  SearchWrap,
  OptionsList,
  OptionRow,
  OptionLabelWrap,
  EmptyState,
} from "./styles.js";

import Icon from "../../../common/Icon/index.jsx";
import Dropdown from "../../../common/Dropdown/index.jsx";
import SearchBox from "../../../common/SearchBox/index.jsx";
import Loader from "../../../common/Loader/index.jsx";
import Tooltip from "../../../common/Tooltip/index.jsx";

import useOnClickOutside from "../../../../utils/useOnClickOutside.jsx";
import useDebounce from "../../../../utils/useDebounce.jsx";

import { PUBLISHER_FILTERS, STRING_SEPARATOR } from "../../../../constants/AppConstants.js";

const SEARCHABLE_MATCHERS = ["is", "is not"];

const normalize = (value) => String(value ?? "").trim();
const parseFilterValues = (value = "") =>
  String(value)
    .split(STRING_SEPARATOR)
    .map((item) => normalize(item))
    .filter(Boolean);

const AutocompleteSearch = ({
  title,
  suggestions,
  filters,
  selected,
  className,
  isLoading,
  onClose,
  onSubmit,
  onTextChange,
  displayKey = "name",
  valueKey = "value",
  ...props
}) => {
  const [expandedFilter, setExpandedFilter] = useState("");
  const [selections, setSelections] = useState([]);
  const [persistedCustomValues, setPersistedCustomValues] = useState([]);
  const [isMergingCustomValues, setIsMergingCustomValues] = useState(false);
  const [searchText, setSearchText] = useState("");
  const wrapperRef = useRef(null);
  const debouncedSearchText = useDebounce(searchText, 600);

  const getOptionValue = (option) =>
    typeof option === "object" && option !== null
      ? (option[valueKey] ?? option[displayKey] ?? "")
      : String(option);

  const getOptionDisplay = (option) =>
    typeof option === "object" && option !== null
      ? (option[displayKey] ?? option[valueKey] ?? "")
      : String(option);

  const getNormalizedSuggestionValueSet = () =>
    new Set(
      (Array.isArray(suggestions) ? suggestions : []).map((option) =>
        normalize(getOptionValue(option)).toLowerCase()
      )
    );

  const handleSubmit = () => {
    onSubmit({
      key: title,
      matcher: expandedFilter,
      value: selections.join(STRING_SEPARATOR),
    });
  };

  const mergeSelections = (incomingValues) => {
    const normalizedExistingSelections = new Set(
      selections.map((item) => normalize(item).toLowerCase())
    );
    const nextSelections = [...selections];
    incomingValues.forEach((item) => {
      const normalizedInputValue = normalize(item);
      if (!normalizedInputValue) return;
      if (!normalizedExistingSelections.has(normalizedInputValue.toLowerCase())) {
        normalizedExistingSelections.add(normalizedInputValue.toLowerCase());
        nextSelections.push(normalizedInputValue);
      }
    });
    setSelections(nextSelections);
  };

  const handleCommitCustomValues = (rawText = "") => {
    const normalizedInputValue = normalize(rawText);
    if (!normalizedInputValue) return;
    setIsMergingCustomValues(true);
    mergeSelections([normalizedInputValue]);
    const normalizedSuggestionValueSet = getNormalizedSuggestionValueSet();
    if (!normalizedSuggestionValueSet.has(normalizedInputValue.toLowerCase())) {
      setPersistedCustomValues((prev) =>
        prev.some((item) => normalize(item).toLowerCase() === normalizedInputValue.toLowerCase())
          ? prev
          : [...prev, normalizedInputValue]
      );
    }
    setSearchText("");
  };

  const handleToggleOption = (option) => {
    const optionValue = getOptionValue(option);
    const normalizedOptionValue = normalize(optionValue).toLowerCase();
    const isAlreadySelected = selections.some(
      (item) => normalize(item).toLowerCase() === normalizedOptionValue
    );
    if (!isAlreadySelected) {
      setSelections((prev) => [...prev, normalize(optionValue)]);
      return;
    }
    setSelections((prev) =>
      prev.filter((item) => normalize(item).toLowerCase() !== normalizedOptionValue)
    );
  };

  const displayedOptions = useMemo(() => {
    if (!Array.isArray(suggestions)) return [];
    if (!searchText?.trim()) return suggestions;
    return suggestions.filter((option) => {
      const display =
        typeof option === "object" && option !== null
          ? (option[displayKey] ?? option[valueKey] ?? "")
          : String(option);
      return String(display).toLowerCase().includes(searchText.toLowerCase().trim());
    });
  }, [suggestions, searchText, displayKey, valueKey]);

  const optionsWithCustomValues = useMemo(() => {
    const optionValues = new Set(
      displayedOptions.map((option) => normalize(getOptionValue(option)).toLowerCase())
    );
    const customValues = persistedCustomValues
      .filter((item) => !optionValues.has(normalize(item).toLowerCase()))
      .filter((item) =>
        searchText?.trim()
          ? normalize(item).toLowerCase().includes(searchText.toLowerCase().trim())
          : true
      )
      .map((item) => ({ value: item, name: item }));
    return [...customValues, ...displayedOptions];
  }, [displayedOptions, persistedCustomValues, searchText]);

  useEffect(() => {
    if (!!selected) {
      const selectedValues = parseFilterValues(selected.value);
      const normalizedSuggestionValueSet = getNormalizedSuggestionValueSet();
      setExpandedFilter(selected.matcher);
      setSelections(selectedValues);
      setPersistedCustomValues(
        selectedValues.filter(
          (item) => !normalizedSuggestionValueSet.has(normalize(item).toLowerCase())
        )
      );
    } else if (!!filters?.length) {
      setExpandedFilter(filters[0].title);
      setPersistedCustomValues([]);
    }
  }, [filters, selected]);

  useEffect(() => {
    if (isMergingCustomValues) {
      setIsMergingCustomValues(false);
    }
  }, [optionsWithCustomValues, isMergingCustomValues]);

  useEffect(() => {
    if (SEARCHABLE_MATCHERS.includes(expandedFilter)) {
      onTextChange(debouncedSearchText);
    }
  }, [debouncedSearchText, expandedFilter, onTextChange]);

  useOnClickOutside(wrapperRef, () => {
    onClose();
  });

  return (
    <AutocompleteContainer className={className} ref={wrapperRef} {...props}>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" className="Close_Icon" onClick={onClose} height="10" width="10" />
      </Header>
      <Body isPublisher={PUBLISHER_FILTERS.includes(title)}>
        <ControlsRow>
          <Dropdown
            options={filters?.map((item) => ({ id: item.title, value: item.title })) || []}
            selected={{ id: expandedFilter, value: expandedFilter }}
            placeholder="is"
            onChange={(option) => {
              setExpandedFilter(option.value);
              setSearchText("");
              if (selected?.matcher !== option.value) {
                setSelections([]);
                setPersistedCustomValues([]);
              } else {
                const selectedValues = parseFilterValues(selected.value);
                const normalizedSuggestionValueSet = getNormalizedSuggestionValueSet();
                setSelections(selectedValues);
                setPersistedCustomValues(
                  selectedValues.filter(
                    (item) => !normalizedSuggestionValueSet.has(normalize(item).toLowerCase())
                  )
                );
              }
            }}
            dropdownButtonStyle={{ minWidth: "0.5rem", padding: "0.5rem 0.75rem" }}
            customOptionsContainerStyle={{ minWidth: "8rem" }}
          />
          <SearchWrap>
            <SearchBox
              placeholder="Search or Add options"
              value={searchText}
              onChange={setSearchText}
              autoFocus={false}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleCommitCustomValues(searchText);
                }
              }}
            />
          </SearchWrap>
        </ControlsRow>
        <OptionsList>
          {(isLoading || isMergingCustomValues) && (
            <EmptyState>
              <Loader size="small" />
            </EmptyState>
          )}
          {!isLoading && !isMergingCustomValues && !optionsWithCustomValues.length && (
            <EmptyState>No options available. Enter a value and press Enter.</EmptyState>
          )}
          {!isLoading &&
            !isMergingCustomValues &&
            optionsWithCustomValues.map((option) => {
              const optionValue = getOptionValue(option);
              const isSelected = selections.some(
                (item) => normalize(item).toLowerCase() === normalize(optionValue).toLowerCase()
              );
              return (
                <OptionRow
                  key={optionValue ?? getOptionDisplay(option)}
                  selected={isSelected}
                  onClick={() => handleToggleOption(option)}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => handleToggleOption(option)}
                  />
                  <OptionLabelWrap>
                    <span>{getOptionDisplay(option)}</span>
                  </OptionLabelWrap>
                </OptionRow>
              );
            })}
        </OptionsList>
      </Body>
      {PUBLISHER_FILTERS.includes(title) && (
        <Banner>
          <strong>Note</strong> : Sponsored job count will not be impacted with this filter
        </Banner>
      )}
      <Footer onClick={!!selections.length ? handleSubmit : null} disabled={!selections.length}>
        <Tooltip text={!selections.length ? "Select atleast 1 option" : ""}>
          <Submit disabled={!selections.length}>DONE</Submit>
        </Tooltip>
      </Footer>
    </AutocompleteContainer>
  );
};

export default AutocompleteSearch;
