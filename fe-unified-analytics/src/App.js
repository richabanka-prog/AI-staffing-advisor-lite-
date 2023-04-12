import React, { useEffect, useState } from "react";

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";
<<<<<<< HEAD
import { StyledContainer, AppContainer } from "./App.styles";
=======
import { StyledContainer, MainContentWrapper, AppContainer } from './App.styles';

import {
    CompareWidget, OverviewWidget, SpendTrendsWidget, PublisherAnalysisWidget,
    RationalDistributionWidget, PerformanceMetricsWidget, TrendsAnalysisWidget,
    HiringFunnelWidget, SourceWiseSpendWidget
} from "./widgets";
>>>>>>> 81a66d7 (Sample data and utils)

import NavBar from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";

import {
<<<<<<< HEAD
  fetchLookerEmbededURL,
  handleFetchAndSaveAccessToken,
} from "./helpers/commonHelper";
=======
    SUMMARY_DATA, SPEND_TRENDS_DATA, HIRING_FUNNEL_DATA, COMPARE_DATA,
    SOURCE_WISE_SPEND, PUBLISHER_ANALYSIS_DATA, TRENDS_ANALYSIS_DATA, PERFORMANCE_METRICS,
    OVERVIEW, RATIONAL_DISTRIBUTION,
} from './constants/SampleData';
>>>>>>> 81a66d7 (Sample data and utils)

function App() {
  const [isOpen, setIsOpen] = useState(true);

  const [embedURL, setEmbedURL] = useState("");

<<<<<<< HEAD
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
=======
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
                    <MainContentWrapper>
                        <Subheader />
                        <div className="content">
                            <div className="grid-1">
                                <OverviewWidget data={OVERVIEW} style={{ width: "100%" }} />
                                <SpendTrendsWidget data={SPEND_TRENDS_DATA} style={{ width: "100%" }} />
                            </div>
                            <HiringFunnelWidget data={HIRING_FUNNEL_DATA} />
                            <CompareWidget data={COMPARE_DATA} />
                            <RationalDistributionWidget data={RATIONAL_DISTRIBUTION} />
                            <SourceWiseSpendWidget data={SOURCE_WISE_SPEND} />
                            <PublisherAnalysisWidget data={PUBLISHER_ANALYSIS_DATA} />
                            <TrendsAnalysisWidget data={TRENDS_ANALYSIS_DATA} />
                            <PerformanceMetricsWidget data={PERFORMANCE_METRICS} />
                        </div>
                    </MainContentWrapper>
                </StyledContainer>
            </AppContainer>
        </>
    );
>>>>>>> 81a66d7 (Sample data and utils)
}
export default App;
