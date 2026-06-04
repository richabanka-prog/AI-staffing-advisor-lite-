import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  AdvancedFilterContainer,
  MoreFilter,
  FilterContainer,
  Sections,
  ClearFilters,
} from "./styles";

import FilterLabel from "../../../../components/common/FilterLabel";
import SearchFilter from "../../../../components/common/SearchFilter";
import Icon from "../../../../components/common/Icon";

import Mixpanel from "../../../../services/MixPanel";
import { getScreenName } from "../../../../utils/helpers";
// import Section from './Section';
import useOnClickOutside from "../../../../utils/useOnClickOutside";
import Section from "./Section";
import { STRING_SEPARATOR } from "../../../../constants/AppConstants";

// Title-case each word of a chip value so the applied chip matches the capitalized dropdown
// options. Done in JS (not CSS) because the chip text is rendered inside the shared FilterLabel
// whose Tooltip passes textTransform:none, defeating a scoped text-transform rule. Preserves the
// STRING_SEPARATOR used to join multi-value selections so FilterLabel's truncation still works.
const titleCaseChipValue = (value) => {
  if (!value || typeof value !== "string") return value;
  return value
    .split(STRING_SEPARATOR)
    .map((part) =>
      part
        .split(" ")
        .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : word))
        .join(" ")
    )
    .join(STRING_SEPARATOR);
};

const AdvancedFilters = ({
  filters,
  sections,
  className,
  disabled,
  value,
  sectionView = false,
  onChange,
}) => {
  const [isFilterSelectionOpen, toggleFilterSelection] = useState(false);
  const [isExtendedFiltersOpen, toggleExtendedFilters] = useState(false);
  const [currentFilter, setCurrentFilter] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [clickedLabelIndex, setClickedLabelIndex] = useState(0);

  const [selectedOption, setSelectedOption] = useState(null);
  const [isHovering, toggleHovering] = useState(false);

  const containerRef = useRef(null);
  const sectionsRef = useRef(null);

  const handleFilterSelection = (option) => {
    const filteredOption = filters.find((op) => op.field === option.field);
    setCurrentFilter(filteredOption);
    toggleFilterSelection(false);
    toggleExtendedFilters(true);
  };

  const handleExtendedFilterSelection = (filter, cf) => {
    const others = selectedFilters.filter((item) => item.field !== filter.key);
    const doesExist = selectedFilters.find((item) => item.field === filter.key);
    if (!!doesExist) {
      const entry = {
        ...doesExist,
        value: filter.name,
        label: filter.label,
      };
      const index = selectedFilters.findIndex((item) => item.field === filter.key);
      onChange([...selectedFilters.slice(0, index), entry, ...selectedFilters.slice(index + 1)]);
    } else {
      onChange([
        ...selectedFilters,
        {
          key: cf?.name || currentFilter?.name,
          matcher: "is",
          value: filter.name,
          field: filter.key,
          label: filter.label,
        },
      ]);
    }
    toggleExtendedFilters(false);
  };

  const handleRemoveFilter = (filter) => {
    const fitlerValue = selectedFilters.filter((item) => item.key !== filter.key);
    onChange(fitlerValue);
  };

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen);
    setClickedLabelIndex(index);
    setCurrentFilter(filters?.find((i) => i.name === item.key));
  };

  const getPosition = () => {
    const nodes = [...containerRef.current?.childNodes];
    return `${nodes?.[clickedLabelIndex]?.offsetLeft}px`;
  };

  const handleSectionSelection = (section) => {
    const filter = filters?.find((i) => i.field === section.field);
    toggleFilterSelection(false);
    toggleExtendedFilters(true);
    setCurrentFilter(filter);
  };

  const handleExpandedOptionSelection = (opt, text) => {
    const filter = filters?.find((i) => i.name === text);
    handleExtendedFilterSelection(opt, filter);
    toggleFilterSelection(false);
    toggleExtendedFilters(false);
  };

  useEffect(() => {
    setSelectedFilters(value);
  }, [value]);

  useOnClickOutside(sectionsRef, () => {
    toggleFilterSelection(false);
    toggleExtendedFilters(false);
  });

  // if (!filters?.length) return null

  return (
    <AdvancedFilterContainer className={className}>
      <Icon name="filter" alt="filter" className="FilterIcon" height="25" width="15" />
      <FilterContainer ref={containerRef}>
        {selectedFilters?.map((item, index) => (
          <FilterLabel
            key={item.key}
            label={`${item.key} ${item.matcher}`}
            text={titleCaseChipValue(item.label)}
            disabled={disabled}
            onClick={() => handleLabelClick(item, index)}
            onRemove={() => handleRemoveFilter(item)}
          />
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          {selectedFilters?.length !== filters?.length && (
            <MoreFilter
              active={isFilterSelectionOpen || isExtendedFiltersOpen}
              disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  toggleFilterSelection(true);
                  setClickedLabelIndex(selectedFilters?.length);
                  Mixpanel.trackEvent(
                    `${selectedFilters?.length >= 1 ? "More" : "Add"} Filters Clicked`,
                    {
                      "Screen name": getScreenName(),
                    }
                  );
                }
              }}
            >
              + {selectedFilters?.length >= 1 ? "More" : "Add"} filters
            </MoreFilter>
          )}
          {!!selectedFilters?.length && (
            <ClearFilters onClick={() => onChange([])}>Clear all</ClearFilters>
          )}
        </div>
        {isFilterSelectionOpen && sectionView && (
          <div
            style={{
              height: "max(30vh, 400px)",
              position: "absolute",
              top: "130%",
              zIndex: 12,
              width: "25rem",
              overflow: "auto",
              scrollbarWidth: "none",
            }}
          >
            <div style={{ height: "100%" }}>
              <Sections ref={sectionsRef}>
                {sections?.map((section, index) => (
                  <Section
                    key={section.title}
                    index={index}
                    totalOptions={sections?.length}
                    title={section.title}
                    options={section.options}
                    active={selectedOption}
                    expanded={true}
                    onChange={handleSectionSelection}
                    onSelectExpandedOption={handleExpandedOptionSelection}
                  />
                ))}
              </Sections>
            </div>
          </div>
        )}
        {isFilterSelectionOpen && !sectionView && (
          <SearchFilter
            options={filters.filter((item) => !selectedFilters?.find((i) => i.key === item.name))}
            style={{ left: getPosition() }}
            idKey="id"
            valueKey="name"
            className="SearchFilter"
            placeholder="Search filter"
            onSelect={handleFilterSelection}
            onClose={() => toggleFilterSelection(false)}
          />
        )}
        {isExtendedFiltersOpen && !!currentFilter && (
          <SearchFilter
            options={currentFilter?.options || []}
            style={{ left: getPosition() }}
            idKey="id"
            valueKey="label"
            className="SearchFilter"
            placeholder={`Search ${currentFilter?.name.toLocaleLowerCase()}`}
            onSelect={handleExtendedFilterSelection}
            onClose={() => toggleExtendedFilters(false)}
          />
        )}
      </FilterContainer>
    </AdvancedFilterContainer>
  );
};

export default AdvancedFilters;
