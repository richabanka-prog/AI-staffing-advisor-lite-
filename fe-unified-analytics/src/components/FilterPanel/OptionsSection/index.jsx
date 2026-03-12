import React from "react";
import SearchBox from "../../common/SearchBox";
import Loader from "../../common/Loader";
import Dropdown from "../../common/Dropdown";
import {
  OptionsSection as StyledOptionsSection,
  SectionHeader,
  OptionsHeaderRow,
  OptionsSearchWrap,
  OptionsList,
  OptionCheckboxRow,
  EmptyOptions,
  Banner,
} from "./styles";
import { PUBLISHER_FILTERS } from "../../../constants/AppConstants";

const MATCHER_OPTIONS = [
  { value: "is", label: "Is" },
  { value: "is not", label: "Is not" }
];

const OptionsSection = ({
  selectedFilter,
  matcher,
  onMatcherChange,
  optionsSearchText,
  onOptionsSearchChange,
  options,
  selectedValues,
  onToggleOption,
  isLoading,
  showBanner,
}) => {
  if (!selectedFilter) {
    return (
      <StyledOptionsSection>
        <SectionHeader>Options</SectionHeader>
        <EmptyOptions>Select a filter from the list</EmptyOptions>
      </StyledOptionsSection>
    );
  }

  const isPublisherFilter = PUBLISHER_FILTERS.includes(selectedFilter.name);

  return (
    <StyledOptionsSection>
      <SectionHeader>Options</SectionHeader>
      <OptionsHeaderRow>
        <Dropdown
          options={MATCHER_OPTIONS}
          selected={MATCHER_OPTIONS.find((o) => o.value === matcher) || MATCHER_OPTIONS[0]}
          idKey="value"
          valueKey="label"
          placeholder="Is"
          onChange={(option) => onMatcherChange(option.value)}
          showSelected={true}
        />
        <OptionsSearchWrap>
          <SearchBox
            placeholder="Search"
            value={optionsSearchText}
            onChange={onOptionsSearchChange}
            autoFocus={false}
          />
        </OptionsSearchWrap>
      </OptionsHeaderRow>
      <OptionsList>
        {isLoading && (
          <EmptyOptions>
            <Loader size="small" />
          </EmptyOptions>
        )}
        {!isLoading && (!options || options.length === 0) && (
          <EmptyOptions>
            {optionsSearchText?.trim()
              ? "No results found"
              : "Type to search or select from list"}
          </EmptyOptions>
        )}
        {!isLoading &&
          options?.length > 0 &&
          options.map((option, index) => {
            const displayLabel =
              typeof option === "object" && option !== null
                ? option.name ?? option.value ?? option.label ?? String(option)
                : String(option);
            const optionValue =
              typeof option === "object" && option !== null
                ? option.value ?? option.id ?? option.name ?? displayLabel
                : option;
            const selectionKey =
              option?.keyValue ?? option?.id ?? `${optionValue}-${index}`;

            const isSelected = selectedValues.includes(optionValue) || selectedValues.includes(displayLabel);
            return (
              <OptionCheckboxRow key={selectionKey} selected={isSelected}>
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => onToggleOption(selectionKey, option, optionValue, displayLabel)}
                  key={selectionKey}
                />
                <span>{displayLabel}</span>
              </OptionCheckboxRow>
            );
          })}
      </OptionsList>
      {showBanner && isPublisherFilter && (
        <Banner>
          <strong>Note</strong>: Sponsored job count will not be impacted with
          this filter
        </Banner>
      )}
    </StyledOptionsSection>
  );
};

export default OptionsSection;
