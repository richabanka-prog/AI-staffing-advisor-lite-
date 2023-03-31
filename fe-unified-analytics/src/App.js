import React, { useState } from "react";

import { FontStyles, GlobalStyle } from "./styles/GlobalStyles";
import { StyledContainer, MainContentWrapper, AppContainer } from './App.styles';

import {
    CompareWidget, MainSummaryWidget, SpendTrendsWidget, PublisherAnalysisWidget,
    RationalDistributionWidget, PerformanceMetricsWidget, TrendsAnalysisWidget,
    HiringFunnelWidget, SourceWiseSpendWidget
} from "./widgets";

import NavBar from "./components/NavBar";
import Subheader from "./components/Subheader";
import Sidebar from "./components/Sidebar";

import {
    SUMMARY_DATA, SPEND_TRENDS_DATA, HIRING_FUNNEL_DATA, COMPARE_DATA,
    SOURCE_WISE_SPEND, PUBLISHER_ANALYSIS_DATA, TRENDS_ANALYSIS_DATA, PERFORMANCE_METRICS
} from './constants/SampleData';

function App() {
    const [isOpen, setIsOpen] = useState(true);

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
                    <MainContentWrapper>
                        <Subheader />
                        <div className="content">
                            <div className="grid-1">
                                <MainSummaryWidget data={SUMMARY_DATA} style={{ width: "100%" }} />
                                <SpendTrendsWidget data={SPEND_TRENDS_DATA} style={{ width: "100%" }} />
                            </div>
                            <HiringFunnelWidget data={HIRING_FUNNEL_DATA} />
                            <CompareWidget data={COMPARE_DATA} />
                            <RationalDistributionWidget data={PUBLISHER_ANALYSIS_DATA} />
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
}
export default App;
