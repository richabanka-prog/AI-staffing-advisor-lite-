import React, { useState, useEffect } from 'react'

import {
  NavbarFilterContainerMobile,
  ApplyButton,
  BreadCrumbContainer,
  BreadCrumbText,
  DropdownLabel,
  DropdownOption,
  DropdownOptionListContainer,
  DropdownOptionsContainer,
  DropdownSearch,
  EntityTextContainer,
  SearchInput,
  Header,
  ContentContainer,
  FilterContainer
} from './styles';

import Icon from '../../common/Icon';
import BottomModal from '../../common/BottomModal';
import Button from '../../common/Button';

import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import ViewSelection from '../ViewSelection';

const VIEW_TYPES = [
  { name: "All" },
  { name: "Saved views" },
]

const NavbarFilterMobile = ({
  hierarchyData,
  isOpen,
  currentEntity,
  filtersMetadata,
  navFilters,
  entityDropdownOptions,
  breadCrumbText,
  onSearchValueChange,
  onSubmitAndCancel,
  views,
  loadingStates,
  onFilterChange
}) => {
  const [searchValue, setSearchValue] = useState("")
  const [selectedViewType, setSelectedViewType] = useState("")

  useEffect(() => {
    setSelectedViewType(view => !view ? VIEW_TYPES[0].name : view)
  }, [])

  useEffect(() => {
    onSearchValueChange(searchValue)
  }, [onSearchValueChange, searchValue])

  return (
    <NavbarFilterContainerMobile>
      {
        isOpen && (
          <BottomModal
            isOpen={isOpen}
            onClose={onSubmitAndCancel}
          // style={{ height: "550px" }}
          >
            <ContentContainer>
              <Header>
                {
                  VIEW_TYPES.map(type => (
                    <Button
                      key={type.name}
                      text={type.name}
                      type={selectedViewType === type.name ? "active" : ""}
                      className="NavbarFilterDropdown__button"
                      onClick={() => {
                        setSelectedViewType(type.name)
                      }}
                    />
                  ))
                }
              </Header>

              {
                selectedViewType === VIEW_TYPES[0].name && (
                  <FilterContainer>
                    <DropdownSearch>
                      <Icon name="search" className="SearchImg" />
                      <SearchInput
                        type="text"
                        placeholder="Search"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                      />
                    </DropdownSearch>
                    <DropdownOptionsContainer>
                      <BreadCrumbContainer>
                        {currentEntity !== LOOKER_FILTER_KEYS.AGENCY_ID && (
                          <Icon
                            name="arrow-left"
                            onClick={filtersMetadata[currentEntity]?.onBack}
                            style={{ cursor: "pointer" }}
                          />
                        )}{" "}
                        <BreadCrumbText>{breadCrumbText}</BreadCrumbText>
                      </BreadCrumbContainer>
                      <EntityTextContainer>
                        {filtersMetadata?.[currentEntity].title || ""} (
                        {filtersMetadata?.[currentEntity].count || ""})
                      </EntityTextContainer>
                      <DropdownOptionListContainer>
                        {entityDropdownOptions?.map((dropdownOption) => (
                          <DropdownOption
                            key={dropdownOption.id}
                            onClick={() => filtersMetadata?.[currentEntity]?.onSelect(dropdownOption.id)}
                            isSelected={dropdownOption?.id === navFilters[currentEntity]}
                          >
                            <DropdownLabel>{dropdownOption.value}</DropdownLabel>
                            <span>
                              <Icon name="arrow-right" style={{ cursor: "pointer" }} />
                            </span>
                          </DropdownOption>
                        ))}
                      </DropdownOptionListContainer>
                    </DropdownOptionsContainer>
                    <ApplyButton onClick={() => onSubmitAndCancel("submit")}>Apply</ApplyButton>
                  </FilterContainer>
                )
              }
              {
                selectedViewType === VIEW_TYPES[1].name && (
                  <ViewSelection
                    views={views}
                    hierarchyData={hierarchyData}
                    loadingStates={loadingStates}
                    onOptionChange={onFilterChange}
                  />
                )
              }
            </ContentContainer>
          </BottomModal>
        )
      }
    </NavbarFilterContainerMobile>
  );
}

export default NavbarFilterMobile;
