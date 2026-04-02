import React from "react";
import Icon from "../../../../common/Icon";
import SearchBox from "../../../../common/SearchBox";
import {
  FiltersSection as StyledFiltersSection,
  SectionHeader,
  FilterOnSearchWrap,
  FilterList,
  FilterListItem,
  FiltersSectionContentContainer,
  OptionsSelectedCountCell,
  FilterListItemTitleContainer,
  EmptyFilters,
} from "./styles";

const FiltersSection = ({
  filteredOptions,
  selectedOptionsByFilter = {},
  activeFilter,
  searchText,
  onSearchChange,
  onFilterToggle,
  disabled,
}) => {
  return (
    <StyledFiltersSection>
      <SectionHeader>Filter on</SectionHeader>
      <FiltersSectionContentContainer>
        <FilterOnSearchWrap>
          <SearchBox placeholder="Search" value={searchText} onChange={onSearchChange} />
        </FilterOnSearchWrap>
        {filteredOptions.length === 0 && !!searchText?.trim() ? (
          <EmptyFilters>No results found</EmptyFilters>
        ) : (
          <FilterList>
            {filteredOptions.map((item) => {
              const count = (selectedOptionsByFilter[item.name] ?? []).length;
              return (
                <FilterListItem
                  key={item.name}
                  type="button"
                  active={activeFilter?.name === item.name}
                  onClick={() => !disabled && onFilterToggle(item)}
                >
                  <FilterListItemTitleContainer>
                    <span>{item.name}</span>
                    {count > 0 && <OptionsSelectedCountCell>{count}</OptionsSelectedCountCell>}
                  </FilterListItemTitleContainer>
                  <Icon name="arrow-right" height="12" width="12" />
                </FilterListItem>
              );
            })}
          </FilterList>
        )}
      </FiltersSectionContentContainer>
    </StyledFiltersSection>
  );
};

export default FiltersSection;
