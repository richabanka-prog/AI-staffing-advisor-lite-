import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  SelectViewContainer,
  Header,
  TabsContainer,
  ViewsContainer,
  EmptyContainer,
  ContentContainer,
  LabelContainer
} from "./styles"

import Button from '../common/Button';
import Tab from '../common/Tab';
import SearchBox from '../common/SearchBox';
import View from './View';
import EmptyText from '../common/EmptyText';
import Loader from '../common/Loader';
import Icon from '../common/Icon';

import useOnClickOutside from '../../utils/useOnClickOutside';
import { REPORTS_TABS } from '../../constants/ReportsConstants';

const VIEW_TYPES = [
  { name: "All" },
  // { name: "Saved views" },
  // { name: "Recent" }
]

const TABS = [
  { name: "Analytics" },
  { name: "Reports" }
]

const SelectView = ({
  views = [],
  loadingStates,
  onOptionChange
}) => {
  const [isExpanded, toggleExpanded] = useState(false)
  const [selectedView, setSelectedView] = useState("")
  const [selectedTab, setSelectedTab] = useState("")
  const [searchText, setSearchText] = useState("")
  const contentRef = useRef(null)

  const filteredViews = useMemo(() => {
    if (!views?.length) return []
    const reports = REPORTS_TABS.map(item => item.title)
    const analyticsViews = views.filter(item => !reports.includes(item.dashboardId))
    const reportsViews = views.filter(item => reports.includes(item.dashboardId))
    const viewsToReturn = selectedTab === TABS[0].name ? analyticsViews : reportsViews

    if (!searchText) return viewsToReturn

    return viewsToReturn.filter(item => item.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))
  }, [searchText, views, selectedTab])

  useEffect(() => {
    setSelectedView(view => !view ? VIEW_TYPES[0].name : view)
    setSelectedTab(tab => !tab ? TABS[0].name : tab)
  }, [])

  useOnClickOutside(contentRef, () => {
    toggleExpanded(false)
  })

  return (
    <SelectViewContainer>
      <LabelContainer
        onClick={() => {
          toggleExpanded(!isExpanded)
        }}
        isOpen={isExpanded}
      >
        <Icon name="report" alt="saved reports" />
        Uber daily report
        <Icon name="arrow-left" alt="arrow" className="SelectView__arrow" />
      </LabelContainer>
      {
        isExpanded && (
          <ContentContainer ref={contentRef}>
            <Header>
              {
                VIEW_TYPES.map(type => (
                  <Button
                    key={type.name}
                    text={type.name}
                    type={selectedView === type.name ? "active" : ""}
                    className="SelectView__button"
                    onClick={() => {
                      setSelectedView(type.name)
                    }}
                  />
                ))
              }
            </Header>
            <TabsContainer>
              <Tab
                options={
                  TABS
                }
                displayKey="name"
                selected={selectedTab}
                onTabChange={setSelectedTab}
              />
            </TabsContainer>
            <SearchBox
              placeholder="Search"
              value={searchText}
              className="SelectView__SearchBox"
              onChange={setSearchText}
            />
            <ViewsContainer>
              {
                !!filteredViews?.length && (
                  filteredViews.map((view, index) => (
                    <View
                      key={JSON.stringify(view)}
                      view={view}
                      loadingStates={loadingStates}
                      isLast={index === (filteredViews.length - 1)}
                      onOptionChange={onOptionChange}
                    />
                  ))
                )
              }
              {
                !filteredViews?.length && (
                  <EmptyContainer>
                    <EmptyText />
                  </EmptyContainer>
                )
              }
              {
                !filteredViews?.length && !!loadingStates?.get && (
                  <EmptyContainer>
                    <Loader size="small" />
                  </EmptyContainer>
                )
              }
            </ViewsContainer>
          </ContentContainer>
        )
      }
    </SelectViewContainer>
  );
}

export default SelectView;