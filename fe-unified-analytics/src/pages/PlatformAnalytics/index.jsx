import React, { useEffect, useState } from "react";
import { css } from "styled-components";
import Subheader from "../../components/common/Subheader";
import Tab from "../../components/common/Tab";
import { HCA_ADVANCED_FILTERS, HCA_TABS } from "./constants";
import {
  FiltersContainer,
  HCAContainer,
  HeaderContainer,
  TabsContainer
} from "./styles";
import CampaignsPage from "./Pages/Campaigns";
import Journey from "./Pages/Journey";
import Interviews from "./Pages/Interviews";
import Scheduling from "./Pages/Scheduling";
import Messaging from "./Pages/Messaging";
import Dropdown from "../../components/common/Dropdown";
import Icon from "../../components/common/Icon";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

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
  const location = useLocation();
  const [selectedTab, setSelectedTab] = useState(null);
  const [advancedFilters, setAdvancedFilters] = useState({
    journey: {
      source: { display: "All sources" },
      jc: { display: "All Job categories" },
    },
    interviews: {
      facility: { display: "All facilities" },
      jc: { display: "All Job categories" },
    },
    messaging: {
      facility: { display: "All facilities" },
    },
    scheduling: {
      facility: { display: "All facilities" },
    }
  });

  useEffect(() => {
    setSelectedTab(HCA_TABS.find(item => item.key === location.pathname.split("/").pop()));
  }, [location]);

  return (
    <HCAContainer>
      <HeaderContainer>
        <Subheader
          title={selectedTab?.page}
          showSaveSchedule={false}
        />
      </HeaderContainer>
      <FiltersContainer>
        {
          !!HCA_ADVANCED_FILTERS[selectedTab?.key]?.length && (
            <Icon name="filter" alt="filter" className="FilterIcon" />
          )
        }
        {
          !!HCA_ADVANCED_FILTERS[selectedTab?.key]?.map((item) => item.options)?.length && (
            HCA_ADVANCED_FILTERS[selectedTab?.key]?.map((item) => (
              <Dropdown
                options={item.options}
                idKey="display"
                valueKey="display"
                selected={advancedFilters[selectedTab?.key][item.name]}
                onChange={(option) => setAdvancedFilters({ ...advancedFilters, [selectedTab?.key]: { ...advancedFilters[selectedTab?.key], [item.name]: option } })}
              />
            ))
          )
        }
      </FiltersContainer>
      <Routes>
        <Route path={`journey`} element={<Journey />} />
        <Route path={`interviews`} element={<Interviews />} />
        <Route path={`messaging`} element={<Messaging />} />
        <Route path={`scheduling`} element={<Scheduling />} />
        <Route path={`campaigns`} element={<CampaignsPage />} />
        <Route path="*" element={<Navigate to={`journey`} />} />
      </Routes>
    </HCAContainer>
  );
};

export default ConnectedIntelligence;
