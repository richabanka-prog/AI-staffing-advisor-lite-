import React, { useEffect, useState } from "react";
import { css } from "styled-components";
import Subheader from "../../components/common/Subheader";
import Tab from "../../components/common/Tab";
import { HCA_TABS } from "./constants";
import {
  FiltersContainer,
  HCAContainer,
  HeaderContainer,
  TabsContainer
} from "./styles";
import CampaignsPage from "./Pages/Campaigns";
import AdvancedFilters from "./Widgets/AdvancedFilters";
import Journey from "./Pages/Journey";
import Interviews from "./Pages/Interviews";
import Scheduling from "./Pages/Scheduling";
import Messaging from "./Pages/Messaging";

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

const ConnectedIntelligence = () => {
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
          title={selectedTab?.page}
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
      {!!selectedTab && selectedTab?.title === "Journey" && <Journey setSelectedTab={setSelectedTab} />}
      {!!selectedTab && selectedTab?.title === "Interviewer" && <Interviews setSelectedTab={setSelectedTab} />}
      {!!selectedTab && selectedTab?.title === "Messaging" && <Messaging setSelectedTab={setSelectedTab} />}
      {!!selectedTab && selectedTab?.title === "Scheduling" && <Scheduling setSelectedTab={setSelectedTab} />}
      {!!selectedTab && selectedTab?.title === "Campaigns" && <CampaignsPage />}
    </HCAContainer>
  );
};

export default ConnectedIntelligence;
