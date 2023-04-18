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
import { LOOKER_FILTER_KEYS } from "../../constants/AppConstants";

function MainApp() {
  const [isOpen, setIsOpen] = useState(true);

  const [embedURL, setEmbedURL] = useState("");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [dashboardIdObj, setDashboardIdObj] = useState(null);
  const [changedDashboardId, setChangedDashboardId] = useState(
    dashboardIdObj?.client?.id
  );

  const [lookerFilter, setLookerFilter] = useState({
    [LOOKER_FILTER_KEYS.AGENCY_ID]: "",
    [LOOKER_FILTER_KEYS.CLIENT_ID]: "",
    [LOOKER_FILTER_KEYS.CAMPAIGN_ID]: "",
    [LOOKER_FILTER_KEYS.JOB_GROUP_ID]: "",
  });

  const [username, setUsername] = useState("");

  async function getEmbeddedURL() {
    const lookerEmbedData = await fetchLookerEmbededURL();
    setEmbedURL(lookerEmbedData.embedUrl);
    setDashboardIdObj(lookerEmbedData.dashboards);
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

  return (
    <MainAppContainer>
      <NavBar
        onMenuClick={toggleDrawer}
        hierarchyData={hierarchyData}
        updateLookerFilter={updateLookerFilter}
        username={username}
        dashboardIdObj={dashboardIdObj}
        setChangedDashboardId={setChangedDashboardId}
      />
      <StyledContainer>
        <Sidebar
          className={`drawer_container ${!isOpen ? "exit" : ""}`}
          isOpen={isOpen}
        />
        <MainContent
          embedURL={embedURL}
          lookerFilter={lookerFilter}
          updateFilter={setLookerFilter}
          username={username}
          hierarchyData={hierarchyData}
          changedDashboardId={changedDashboardId}
        />
      </StyledContainer>
    </MainAppContainer>
  );
}
export default MainApp;
