import React, { useEffect, useState } from "react";

import NavBar from "../NavBar";
import Sidebar from "../Sidebar";
import MainContent from "../MainContent";
import Subheader from '../Subheader';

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

  async function getEmbeddedURL() {
    const embedURL = await fetchLookerEmbededURL();
    setEmbedURL(embedURL);
  }

  async function getHierarchyData() {
    const hierarchyData = await fetchHierarchyData();
    setHierarchyData(hierarchyData);
  }

  useEffect(() => {
    (async () => {
      await handleFetchAndSaveAccessToken();
      await getEmbeddedURL();
      await getHierarchyData();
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
      />
      <StyledContainer>
        <Sidebar
          className={`drawer_container ${!isOpen ? "exit" : ""}`}
          isOpen={isOpen}
        />
        <Subheader name="Akash" />
        <MainContent
          embedURL={embedURL}
          lookerFilter={lookerFilter}
        />
      </StyledContainer>
    </MainAppContainer>
  );
}
export default MainApp;
