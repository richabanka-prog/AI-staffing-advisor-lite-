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
  OptionsSelectedCountCell,
  FilterListItemTitleContainer,
} from "./styles";

const FilterOnSection = ({
  filterOptions,
  selectedOptionsByFilter = {},
  activeFilter,
  searchText,
  onSearchChange,
  onFilterToggle,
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
      </FilterOnSectionContentContainer>
    </StyledFilterOnSection>
  );
};

export default FilterOnSection;
