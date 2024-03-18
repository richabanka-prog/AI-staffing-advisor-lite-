import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  ViewSelectionContainer,
  TabsContainer,
  ViewsContainer,
  EmptyContainer,
} from "./styles"

import Tab from '../../common/Tab';
import SearchBox from '../../common/SearchBox';
import View from './View';
import EmptyText from '../../common/EmptyText';
import Loader from '../../common/Loader';

import { REPORTS_TABS } from '../../../constants/ReportsConstants';
import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';

const TABS = [
  { name: "Analytics" },
  { name: "Reports" }
]

const ViewSelection = ({
  views = [],
  hierarchyData,
  loadingStates,
  onOptionChange
}) => {
  let [searchParams] = useSearchParams();
  const [selectedTab, setSelectedTab] = useState("")
  const [searchText, setSearchText] = useState("")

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
    setSelectedTab(window.location.pathname?.includes("report") ? TABS[1].name : TABS[0].name)
  }, [])

  return (
    <ViewSelectionContainer>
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
        className="ViewSelection__SearchBox"
        onChange={setSearchText}
      />
      <ViewsContainer>
        {
          !!filteredViews?.length && (
            filteredViews.map((view) => (
              <View
                key={JSON.stringify(view)}
                view={view}
                isSeleted={view?.filterId === Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.FILTER_ID]}
                hierarchyData={hierarchyData}
                loadingStates={loadingStates}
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
    </ViewSelectionContainer>
  );
}

export default ViewSelection;