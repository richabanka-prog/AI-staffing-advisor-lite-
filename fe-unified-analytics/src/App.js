import React, { useEffect, useState } from "react";

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";
import { StyledContainer, AppContainer } from "./App.styles";

import NavBar from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";

import {
  fetchLookerEmbededURL,
  handleFetchAndSaveAccessToken,
  fetchHierarchyData,
} from "./helpers/commonHelper";

function App() {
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
    <>
      <FontStyles />
      <GlobalStyle />
      <AppContainer>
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
          <MainContent
            embedURL={embedURL}
            lookerFilter={lookerFilter}
          ></MainContent>
        </StyledContainer>
      </AppContainer>
    </>
  );
}
export default App;
