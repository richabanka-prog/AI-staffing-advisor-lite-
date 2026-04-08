import React from "react";
import SearchBox from "../../../../common/SearchBox";
import Loader from "../../../../common/Loader";
import Dropdown from "../../../../common/Dropdown";
import {
  OptionsSection as StyledOptionsSection,
  SectionHeader,
  OptionsHeaderRow,
  OptionsSearchWrap,
  OptionsList,
  OptionCheckboxRow,
  OptionLabelWrap,
  EmptyOptions,
  Banner,
  OptionLabel,
} from "./styles";
import { PUBLISHER_FILTERS } from "../../../../../constants/AppConstants";
import { caseInsensitiveFilterKey } from "../../../helpers";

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
  onCommitCustomValues,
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
  const hasOptions = Array.isArray(options) && options.length > 0;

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
            placeholder="Search or Add options"
            value={optionsSearchText}
            onChange={onOptionsSearchChange}
            autoFocus={false}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onCommitCustomValues?.(optionsSearchText);
              }
            }}
          />
        </OptionsSearchWrap>
      </OptionsHeaderRow>

      <OptionsList>
        {isLoading && (
          <EmptyOptions>
            <Loader size="small" />
          </EmptyOptions>
        )}
        {!isLoading && !hasOptions && (
          <EmptyOptions>Start typing to add a value, then press Enter to apply.</EmptyOptions>
        )}
        {!isLoading && hasOptions && (
          <>
            {!!optionsSearchText?.trim() &&
              (() => {
                const allDisplayedSelected = options.every((opt) => {
                  const v = caseInsensitiveFilterKey(opt?.value ?? opt?.name ?? opt ?? "");
                  return selectedValues.some((sv) => caseInsensitiveFilterKey(sv) === v);
                });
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
              const optKey = caseInsensitiveFilterKey(optValue);
              const isSelected = selectedValues.some(
                (sv) => caseInsensitiveFilterKey(sv) === optKey
              );
              return (
                <OptionCheckboxRow
                  key={`${optKey}_${index}`}
                  selected={isSelected}
                  onClick={() => onToggleOption(index, option, option?.value, option?.name)}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => onToggleOption(index, option, option?.value, option?.name)}
                  />
                  <OptionLabelWrap>
                    <OptionLabel>{option?.name ?? option?.value ?? String(option)}</OptionLabel>
                  </OptionLabelWrap>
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
