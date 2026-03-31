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
  { value: "is not", label: "Is not" },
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
  onToggleSelectAll,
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
          dropdownButtonStyle={{ minWidth: "0.5rem" }}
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
            {optionsSearchText?.trim() ? "No results found" : "Type to search or select from list"}
          </EmptyOptions>
        )}
        {!isLoading && options?.length > 0 && (
          <>
            {!!optionsSearchText?.trim() &&
              (() => {
                const allDisplayedSelected = options.every((opt) =>
                  selectedValues.includes(opt?.value ?? opt?.name ?? opt)
                );
                return (
                  <OptionCheckboxRow
                    key="select-all"
                    selected={allDisplayedSelected}
                    onClick={onToggleSelectAll}
                  >
                    <input
                      type="checkbox"
                      checked={allDisplayedSelected}
                      readOnly
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSelectAll();
                      }}
                    />
                    <span>Select all matching results ({options.length})</span>
                  </OptionCheckboxRow>
                );
              })()}
            {options.map((option, index) => {
              const optValue = option?.value ?? option?.name ?? option;
              return (
                <OptionCheckboxRow
                  key={index}
                  selected={selectedValues.includes(optValue)}
                  onClick={() => onToggleOption(index, option, option?.value, option?.name)}
                >
                  <input
                    type="checkbox"
                    checked={selectedValues.includes(optValue)}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => onToggleOption(index, option, option?.value, option?.name)}
                  />
                  <span>{option?.name ?? option?.value ?? String(option)}</span>
                </OptionCheckboxRow>
              );
            })}
          </>
        )}
      </OptionsList>
      {showBanner && isPublisherFilter && (
        <Banner>
          <strong>Note</strong>: Sponsored job count will not be impacted with this filter
        </Banner>
      )}
    </StyledOptionsSection>
  );
};

export default OptionsSection;
