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

function MainApp() {
  const [isOpen, setIsOpen] = useState(true);

  const [embedURL, setEmbedURL] = useState("");
  const [hierarchyData, setHierarchyData] = useState(null);
  const [lookerFilter, setLookerFilter] = useState({
    agencyId: "",
    clientId: "",
    campaignId: "",
    jobgroupId: "",
  });

  const [username, setUsername] = useState("");

  async function getEmbeddedURL() {
    const embedURL = await fetchLookerEmbededURL();
    setEmbedURL(embedURL);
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
    (async () => {
      await handleFetchAndSaveAccessToken();
      await getEmbeddedURL();
      await getHierarchyData();
      saveUsername();
    })();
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
        />
      </StyledContainer>
    </MainAppContainer>
  );
}
export default MainApp;
