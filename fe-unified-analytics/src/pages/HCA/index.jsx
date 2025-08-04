import React, { useEffect, useState } from "react";
import { css } from "styled-components";
import Subheader from "../../components/common/Subheader";
import Tab from "../../components/common/Tab";
import { HCA_ADVANCED_FILTERS, HCA_TABS } from "./constants";
import OverviewPage from "./Pages/Overview";
import {
  FiltersContainer,
   HCAContainer,
   HeaderContainer,
   TabsContainer
} from "./styles";
import CampaignsPage from "./Pages/Campaigns";
import EventsPage from "./Pages/Events";
import LandingPage from "./Pages/LandingPage";
import AdvancedFilters from "./Widgets/AdvancedFilters";

const TAB_CUSTOM_STYLES = (props) => css`
    background: ${props.active ? "#303F9F" : "#FFFFFF"};
    color: ${props.active ? "#FFFFFF" : "#4B5563"};
    border: none;
    border-right: 1px solid #E5E7EB;
    border-radius: 0;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
    &:hover {
      background: ${props.active ? "#303F9F" : "#F5F5F5"};
      color: ${props.active ? "#FFFFFF" : "#4B5563"};
      border-bottom: none;
    }
    &:last-child {
      border-right: none;
    }
`;

const HCA = () => {
  const [selectedTab, setSelectedTab] = useState(null);
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [scrollToBottom, setScrollToBottom] = useState(false);

  useEffect(() => {
    setSelectedTab(HCA_TABS[0]);
  }, []);

  return (
    <HCAContainer>
      <HeaderContainer>
        <Subheader
          title="Candidate Engagement Analytics"
          showSaveSchedule={false}
        />
        <TabsContainer>
          <Tab
            options={HCA_TABS}
            selected={selectedTab?.title}
            onTabChange={setSelectedTab}
            tabOptionStyle={TAB_CUSTOM_STYLES}
          />
        </TabsContainer>
      </HeaderContainer>
      <FiltersContainer>
        <AdvancedFilters
          tab={selectedTab?.key}
          onChange={setAdvancedFilters}
          value={advancedFilters}
          disabled={false}
        />
      </FiltersContainer>
      {!!selectedTab && selectedTab?.title === "Overview" && <OverviewPage setSelectedTab={setSelectedTab}/>}
      {!!selectedTab && selectedTab?.title === "Campaigns" && <CampaignsPage />}
      {!!selectedTab && selectedTab?.title === "Events" && <EventsPage setSelectedTab={setSelectedTab} setScrollToBottom={setScrollToBottom}/>}
      {!!selectedTab && selectedTab?.title === "Landing pages" && <LandingPage scrollToBottom={scrollToBottom} setScrollToBottom={setScrollToBottom} />}
    </HCAContainer>
  );
};

export default HCA;
