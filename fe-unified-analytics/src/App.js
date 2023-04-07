import React, { useEffect, useState } from "react";

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";
import { StyledContainer, AppContainer } from "./App.styles";

import NavBar from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";

import {
  fetchLookerEmbededURL,
  handleFetchAndSaveAccessToken,
} from "./helpers/commonHelper";

function App() {
  const [isOpen, setIsOpen] = useState(true);

  const [embedURL, setEmbedURL] = useState("");

  async function getEmbeddedURL() {
    const embedURL = await fetchLookerEmbededURL();
    setEmbedURL(embedURL);
  }

  useEffect(() => {
    (async () => {
      await handleFetchAndSaveAccessToken();
      await getEmbeddedURL();
    })();
  }, []);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <FontStyles />
      <GlobalStyle />
      <AppContainer>
        <NavBar onMenuClick={toggleDrawer} />
        <StyledContainer>
          <Sidebar
            className={`drawer_container ${!isOpen ? "exit" : ""}`}
            isOpen={isOpen}
          />
          <MainContent embedURL={embedURL}></MainContent>
        </StyledContainer>
      </AppContainer>
    </>
  );
}
export default App;
