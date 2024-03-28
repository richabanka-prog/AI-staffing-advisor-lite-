import React, { useEffect, useState, useMemo } from 'react';

import {
  NavbarFilterDropdownContainer,
  Header,
  ContentContainer,
  FiltersContainer,
  FilterContentContainer,
  ButtonsContainer,
  HeaderFilterContainer,
  ViewSelectionContainer,
  TabsContainer,
  SearchHeaderContainer
} from "./styles";

import Button from '../../common/Button';
import Modal from '../../common/Modal';
import ViewSelection from '../ViewSelection';
import FilterSelection from '../FilterSelection';
import SearchBox from '../../common/SearchBox';
import Icon from '../../common/Icon';
import Tab from '../../common/Tab';
import Title from '../../common/Title';

import { REPORTS_TABS } from '../../../constants/ReportsConstants';
import { DROPDOWN_ENTITY } from '../helper';

const VIEW_TYPES = [
  { name: "All" },
  { name: "Saved views" },
]

const VIEW_TABS = [
  { name: "Analytics" },
  { name: "Reports" }
]

const NavbarFilterDropdown = ({
  metadata,
  views = [],
  searchResults = [],
  hierarchyData,
  loadingStates,
  searchValue,
  onSearchTextChange,
  currentLevel,
  onFilterChange,
  onClose,
  onSubmit
}) => {
  const [selectedViewType, setSelectedViewType] = useState("")
  const [selectedTab, setSelectedTab] = useState("")
  const [isSearching, toggleSearching] = useState(false)

  const filteredViews = useMemo(() => {
    if (!views?.length) return []
    const reports = REPORTS_TABS.map(item => item.title)
    const analyticsViews = views.filter(item => !reports.includes(item.dashboardId))
    const reportsViews = views.filter(item => reports.includes(item.dashboardId))
    const viewsToReturn = selectedTab === VIEW_TABS[0].name ? analyticsViews : reportsViews
    return viewsToReturn
  }, [views, selectedTab])

  useEffect(() => {
    setSelectedViewType(view => !view ? VIEW_TYPES[0].name : view)
  }, [])

  useEffect(() => {
    setSelectedTab(window.location.pathname?.includes("report") ? VIEW_TABS[1].name : VIEW_TABS[0].name)
  }, [])

  useEffect(() => {
    toggleSearching(searchValue?.length > 1)
  }, [searchValue])

  return (
    <Modal position="center" transparent className="Navbar__dropdown" onClose={onClose}>
      <NavbarFilterDropdownContainer>
        <Header isSearching={isSearching}>
          {
            !isSearching && (
              <HeaderFilterContainer>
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
              </HeaderFilterContainer>
            )
          }
          {
            isSearching && (
              <SearchHeaderContainer>
                <Icon
                  name="arrow-left"
                  className="Back__icon"
                  onClick={() => onSearchTextChange("")}
                />
                <Title text="Search" />
              </SearchHeaderContainer>
            )
          }
          <SearchBox
            placeholder='Search'
            clearIcon
            value={searchValue}
            onChange={onSearchTextChange}
          />
        </Header>
        <ContentContainer>
          {
            !!searchResults?.length && (
              <ViewSelection
                views={searchResults}
                hierarchyData={hierarchyData}
                loadingStates={loadingStates}
                onOptionChange={onFilterChange}
              />
            )
          }
          {
            (!searchResults?.length && selectedViewType === VIEW_TYPES[0].name) && (
              <FilterContentContainer>
                <FiltersContainer>
                  {
                    metadata?.map(item => (
                      <FilterSelection
                        key={item.title}
                        title={item.title}
                        count={item.count - 1}
                        options={item.options}
                        selected={item.selected}
                        currentLevel={currentLevel}
                        expandable={item.title !== DROPDOWN_ENTITY.JOB_GROUP}
                        onSelect={item.onSelect}
                      />
                    ))
                  }
                </FiltersContainer>
                <ButtonsContainer>
                  <Button text="Cancel" onClick={onClose} />
                  <Button text="Apply" type="submit" onClick={onSubmit} />
                </ButtonsContainer>
              </FilterContentContainer>
            )
          }
          {
            (!searchResults?.length && selectedViewType === VIEW_TYPES[1].name) && (
              <ViewSelectionContainer>
                <TabsContainer>
                  <Tab
                    options={VIEW_TABS}
                    displayKey="name"
                    selected={selectedTab}
                    onTabChange={setSelectedTab}
                  />
                </TabsContainer>
                <ViewSelection
                  views={filteredViews}
                  hierarchyData={hierarchyData}
                  loadingStates={loadingStates}
                  onOptionChange={onFilterChange}
                />
              </ViewSelectionContainer>
            )
          }
        </ContentContainer>
      </NavbarFilterDropdownContainer>
    </Modal>
  );
}

export default NavbarFilterDropdown;
