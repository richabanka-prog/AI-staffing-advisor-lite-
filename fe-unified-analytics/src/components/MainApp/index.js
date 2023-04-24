import React, { useEffect, useState } from "react";

import NavBar from "../NavBar";
import Sidebar from "../Sidebar";
import MainContent from "../MainContent";

import {
  fetchLookerEmbededURL,
  handleFetchAndSaveAccessToken,
  fetchHierarchyData,
} from "../../helpers/commonHelper";

import { StyledContainer, MainAppContainer } from "./styles";
import {
  COMPARE_OPTIONS,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import { logoutFromUAApp } from "../../helpers/authHelper";
import CompareWidget from "../../widgets/CompareWidget";
import { COMPARE_DATA, HIRING_FUNNEL_DATA } from "../../constants/SampleData";
import HiringFunnelWidget from "../../widgets/HiringFunnelWidget";

function MainApp() {
  const [isOpen, setIsOpen] = useState(true);

  const [embedURL, setEmbedURL] = useState("");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [dashboardIdObj, setDashboardIdObj] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isFilterUpdated, setIsFilterUpdated] = useState(false);

  const [lookerFilter, setLookerFilter] = useState({
    [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
    [LOOKER_FILTER_KEYS.DASHBOARD_ID]: "",
  });

  const [username, setUsername] = useState("");

  useEffect(() => {
    if (
      !localStorage.getItem("refreshToken") &&
      !localStorage.getItem("accessToken")
    ) {
      logoutFromUAApp();
    }

    if (!localStorage.getItem("refreshToken")) {
      logoutFromUAApp();
    }
  });

  async function getEmbeddedURL() {
    const lookerEmbedData = await fetchLookerEmbededURL();
    setEmbedURL(lookerEmbedData.embedUrl);
    setDashboardIdObj(lookerEmbedData.dashboards);
    setLookerFilter((prevState) => ({
      ...prevState,
      [LOOKER_FILTER_KEYS.DASHBOARD_ID]: lookerEmbedData.dashboards.client.id,
    }));
  }

  async function getHierarchyData() {
    const hierarchyData = await fetchHierarchyData();
    setHierarchyData(hierarchyData);
  }

  function saveUsername() {
    const token = localStorage.getItem("accessToken");
    if (token) {
      const parsed = JSON.parse(atob(token.split(".")[1]));
      setUsername(parsed.name);
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        await handleFetchAndSaveAccessToken();
        await getEmbeddedURL();
        await getHierarchyData();
        setIsLoggedIn(true);
        saveUsername();
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    fetchData();
  }, []);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const updateLookerFilter = (updatedLookerObj) => {
    setLookerFilter({
      ...lookerFilter,
      ...updatedLookerObj,
    });
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <MainAppContainer>
      <NavBar
        onMenuClick={toggleDrawer}
        hierarchyData={hierarchyData}
        updateLookerFilter={updateLookerFilter}
        username={username}
        dashboardIdObj={dashboardIdObj}
        setIsFilterUpdated={setIsFilterUpdated}
      />
      {/* <Sidebar
          className={`drawer_container ${!isOpen ? "exit" : ""}`}
          isOpen={isOpen}
        /> */}
      <StyledContainer>
        <MainContent
          embedURL={embedURL}
          lookerFilter={lookerFilter}
          updateFilter={setLookerFilter}
          username={username}
          hierarchyData={hierarchyData}
          isFilterUpdated={isFilterUpdated}
          setIsFilterUpdated={setIsFilterUpdated}
        />
      </StyledContainer>
      {/* <HiringFunnelWidget
        data={HIRING_FUNNEL_DATA}
        options={COMPARE_OPTIONS}
        onOptionChange={() => {}}
      /> */}
    </MainAppContainer>
  );
}
export default MainApp;
