import React, { useEffect, useState } from "react";

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";
import { StyledContainer, MainContentWrapper, AppContainer } from './App.styles';

import {
    CompareWidget, OverviewWidget, SpendTrendsWidget, PublisherAnalysisWidget,
    RationalDistributionWidget, PerformanceMetricsWidget, TrendsAnalysisWidget,
    HiringFunnelWidget, SourceWiseSpendWidget
} from "./widgets";

import NavBar from "./components/NavBar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";

import {
    fetchLookerEmbededURL,
    handleFetchAndSaveAccessToken,
    fetchHierarchyData
} from "./helpers/commonHelper";

import {
    SUMMARY_DATA, SPEND_TRENDS_DATA, HIRING_FUNNEL_DATA, COMPARE_DATA,
    SOURCE_WISE_SPEND, PUBLISHER_ANALYSIS_DATA, TRENDS_ANALYSIS_DATA, PERFORMANCE_METRICS,
    OVERVIEW, RATIONAL_DISTRIBUTION,
} from './constants/SampleData';
import { onCompareFilterChange } from "./Filters";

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
                    />
                    {/* <CompareWidget onOptionChange={onCompareFilterChange} /> */}
                    {/* <PublisherAnalysisWidget data={PUBLISHER_ANALYSIS_DATA} /> */}
                </StyledContainer>
            </AppContainer>
        </>
    );
}
export default App;
