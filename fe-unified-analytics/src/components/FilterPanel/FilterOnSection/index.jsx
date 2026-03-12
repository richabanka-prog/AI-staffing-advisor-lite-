import React from "react";
import Icon from "../../common/Icon";
import SearchBox from "../../common/SearchBox";
import {
  FilterOnSection as StyledFilterOnSection,
  SectionHeader,
  FilterOnSearchWrap,
  FilterList,
  FilterListItem,
  FilterOnSectionContentContainer,
} from "./styles";

const FilterOnSection = ({
  filterOptions,
  selectedFilter,
  searchText,
  onSearchChange,
  onFilterSelect,
  disabled,
}) => {
  const filteredOptions = React.useMemo(() => {
    if (!searchText?.trim()) return filterOptions;
    const q = searchText.toLowerCase().trim();
    return filterOptions.filter((item) =>
      (item.name || "").toLowerCase().includes(q)
    );
  }, [filterOptions, searchText]);

  return (
    <StyledFilterOnSection>
      <SectionHeader>Filter on</SectionHeader>
      <FilterOnSectionContentContainer>
        <FilterOnSearchWrap>
          <SearchBox placeholder="Search" value={searchText} onChange={onSearchChange} />
        </FilterOnSearchWrap>
        <FilterList>
          {filteredOptions.map((item) => (
            <FilterListItem
              key={item.name}
              type="button"
              selected={selectedFilter?.name === item.name}
              onClick={() => !disabled && onFilterSelect(item)}
            >
              <span>{item.name}</span>
              <Icon name="arrow-right" height="12" width="12" />
            </FilterListItem>
          ))}
        </FilterList>
      </FilterOnSectionContentContainer>
    </StyledFilterOnSection>
  );
};

export default FilterOnSection;
