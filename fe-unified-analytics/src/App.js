import "./App.css";
import { LookerEmbedSDK } from "@looker/embed-sdk";
import { ComponentsProvider, Heading, Span, Button } from "@looker/components";
import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import { FaBars } from "react-icons/fa";
import { GlobalStyle } from "./styles/GlobalStyles";
import MainSummaryWidget from "./components/MainSummaryWidget";
import Dashboard from "./assets/icon/dashboard.svg";
import Report from "./assets/icon/report.svg";
import Users from "./assets/icon/users.svg";
import Logo from "./assets/icon/logo.svg";
import SpendTrendsWidget from "./components/SpendTrendsWidget";
import CompareWidget from "./components/CompareWidget";
import PublisherAnalysisWidget from "./components/PublisherAnalysisWidget";
import RationalDistributionWidget from "./components/RationalDistributionWidget";
import PerformanceMetrics from "./components/PerformanceMetricsWidget";
import TrendsAnalysis from "./components/TrendsAnalysisWidget";
import HiringFunnel from "./components/HiringFunnelWidget";
import SourceWiseSpend from "./components/SourceWiseSpendWidget";

const SPEND_TRENDS_DATA = [
  {
    Date: { value: "2023-01-01" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 10000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-02" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 30000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-03" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 60000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-04" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 70000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-05" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 100000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-06" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 150000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-07" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 180000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-08" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 210000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-09" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 240000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-10" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-11" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-12" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-13" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-14" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-15" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-16" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-17" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-18" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-19" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
  {
    Date: { value: "2023-01-20" },
    max_date: { value: "2023-01-07" },
    spend: { value: 10000 },
    cumulative_spend: { value: 270000 },
    budget_cap: { value: 150000 },
  },
];

const PERFORMANCE_METRICS = {
  data: [
    {
      id: 1,
      Campaign: { value: "Argentina" },
      Status: { value: "Active" },
      Budget: { value: 100 },
      "Projected Spend": { value: 95 },
      Spend: { value: 90 },
      Clicks: { value: 10 },
      CPC: { value: 9 },
      Applies: { value: 3 },
      CPA: { value: 30 },
      Hires: { value: 1 },
      CPH: { value: 90 },
    },
    {
      id: 2,
      Campaign: { value: "India" },
      Status: { value: "Active" },
      Budget: { value: 150 },
      "Projected Spend": { value: 150 },
      Spend: { value: 30 },
      Clicks: { value: 9 },
      CPC: { value: 3.33 },
      Applies: { value: 7 },
      CPA: { value: 4.28 },
      Hires: { value: 2 },
      CPH: { value: 15 },
    },
    {
      id: 3,
      Campaign: { value: "Argentina" },
      Status: { value: "Active" },
      Budget: { value: 100 },
      "Projected Spend": { value: 95 },
      Spend: { value: 150 },
      Clicks: { value: 10 },
      CPC: { value: 9 },
      Applies: { value: 3 },
      CPA: { value: 30 },
      Hires: { value: 1 },
      CPH: { value: 90 },
    },
    {
      id: 4,
      Campaign: { value: "India" },
      Status: { value: "Inactive" },
      Budget: { value: 150 },
      "Projected Spend": { value: 150 },
      Spend: { value: 30 },
      Clicks: { value: 9 },
      CPC: { value: 3.33 },
      Applies: { value: 7 },
      CPA: { value: 4.28 },
      Hires: { value: 2 },
      CPH: { value: 15 },
    },
    {
      id: 5,
      Campaign: { value: "Argentina" },
      Status: { value: "Active" },
      Budget: { value: 100 },
      "Projected Spend": { value: 95 },
      Spend: { value: 90 },
      Clicks: { value: 10 },
      CPC: { value: 9 },
      Applies: { value: 3 },
      CPA: { value: 30 },
      Hires: { value: 1 },
      CPH: { value: 90 },
    },
    {
      id: 6,
      Campaign: { value: "India" },
      Status: { value: "Active" },
      Budget: { value: 150 },
      "Projected Spend": { value: 150 },
      Spend: { value: 30 },
      Clicks: { value: 9 },
      CPC: { value: 3.33 },
      Applies: { value: 7 },
      CPA: { value: 4.28 },
      Hires: { value: 2 },
      CPH: { value: 15 },
    },
    {
      id: 7,
      Campaign: { value: "Argentina" },
      Status: { value: "Inactive" },
      Budget: { value: 100 },
      "Projected Spend": { value: 95 },
      Spend: { value: 120 },
      Clicks: { value: 10 },
      CPC: { value: 9 },
      Applies: { value: 3 },
      CPA: { value: 30 },
      Hires: { value: 1 },
      CPH: { value: 90 },
    },
    {
      id: 8,
      Campaign: { value: "India" },
      Status: { value: "Active" },
      Budget: { value: 150 },
      "Projected Spend": { value: 150 },
      Spend: { value: 30 },
      Clicks: { value: 9 },
      CPC: { value: 3.33 },
      Applies: { value: 7 },
      CPA: { value: 4.28 },
      Hires: { value: 2 },
      CPH: { value: 15 },
    },
    {
      id: 9,
      Campaign: { value: "Argentina" },
      Status: { value: "Active" },
      Budget: { value: 100 },
      "Projected Spend": { value: 95 },
      Spend: { value: 100 },
      Clicks: { value: 10 },
      CPC: { value: 9 },
      Applies: { value: 3 },
      CPA: { value: 30 },
      Hires: { value: 1 },
      CPH: { value: 90 },
    },
    {
      id: 10,
      Campaign: { value: "India" },
      Status: { value: "Active" },
      Budget: { value: 150 },
      "Projected Spend": { value: 150 },
      Spend: { value: 30 },
      Clicks: { value: 9 },
      CPC: { value: 3.33 },
      Applies: { value: 7 },
      CPA: { value: 4.28 },
      Hires: { value: 2 },
      CPH: { value: 15 },
    },
    {
      id: 11,
      Campaign: { value: "India" },
      Status: { value: "Active" },
      Budget: { value: 150 },
      "Projected Spend": { value: 150 },
      Spend: { value: 30 },
      Clicks: { value: 9 },
      CPC: { value: 3.33 },
      Applies: { value: 7 },
      CPA: { value: 4.28 },
      Hires: { value: 2 },
      CPH: { value: 15 },
    },
    {
      id: 12,
      Campaign: { value: "India" },
      Status: { value: "Active" },
      Budget: { value: 150 },
      "Projected Spend": { value: 150 },
      Spend: { value: 30 },
      Clicks: { value: 9 },
      CPC: { value: 3.33 },
      Applies: { value: 7 },
      CPA: { value: 4.28 },
      Hires: { value: 2 },
      CPH: { value: 15 },
    },
    {
      id: 13,
      Campaign: { value: "Argentina" },
      Status: { value: "Active" },
      Budget: { value: 100 },
      "Projected Spend": { value: 95 },
      Spend: { value: 200 },
      Clicks: { value: 10 },
      CPC: { value: 9 },
      Applies: { value: 3 },
      CPA: { value: 30 },
      Hires: { value: 1 },
      CPH: { value: 90 },
    },
    {
      id: 14,
      Campaign: { value: "Argentina" },
      Status: { value: "Active" },
      Budget: { value: 100 },
      "Projected Spend": { value: 95 },
      Spend: { value: 90 },
      Clicks: { value: 10 },
      CPC: { value: 9 },
      Applies: { value: 3 },
      CPA: { value: 30 },
      Hires: { value: 1 },
      CPH: { value: 90 },
    },
    // {
    //     "id": 15,
    //     'Campaign': { 'value': 'Argentina' }, 'Status': { 'value': 'Active' }, 'Budget': { 'value': 100 }, 'Projected Spend': { 'value': 95 }, 'Spend': { 'value': 90 }, 'Clicks': { 'value': 10 }, 'CPC': { 'value': 9 }, 'Applies': { 'value': 3 }, 'CPA': { 'value': 30 }, 'Hires': { 'value': 1 }, 'CPH': { 'value': 90 }

    // },
    // {
    //     "id": 10,
    //     'Campaign': { 'value': 'India' }, 'Status': { 'value': 'Active' }, 'Budget': { 'value': 150 }, 'Projected Spend': { 'value': 150 }, 'Spend': { 'value': 30 }, 'Clicks': { 'value': 9 }, 'CPC': { 'value': 3.33 }, 'Applies': { 'value': 7 }, 'CPA': { 'value': 4.28 }, 'Hires': { 'value': 2 }, 'CPH': { 'value': 15 }

    // },
    // {
    //     "id": 11,
    //     'Campaign': { 'value': 'India' }, 'Status': { 'value': 'Active' }, 'Budget': { 'value': 150 }, 'Projected Spend': { 'value': 150 }, 'Spend': { 'value': 30 }, 'Clicks': { 'value': 9 }, 'CPC': { 'value': 3.33 }, 'Applies': { 'value': 7 }, 'CPA': { 'value': 4.28 }, 'Hires': { 'value': 2 }, 'CPH': { 'value': 15 }

    // },
    // {
    //     "id": 12,
    //     'Campaign': { 'value': 'India' }, 'Status': { 'value': 'Active' }, 'Budget': { 'value': 150 }, 'Projected Spend': { 'value': 150 }, 'Spend': { 'value': 30 }, 'Clicks': { 'value': 9 }, 'CPC': { 'value': 3.33 }, 'Applies': { 'value': 7 }, 'CPA': { 'value': 4.28 }, 'Hires': { 'value': 2 }, 'CPH': { 'value': 15 }

    // },
    // {
    //     "id": 13,
    //     'Campaign': { 'value': 'Argentina' }, 'Status': { 'value': 'Active' }, 'Budget': { 'value': 100 }, 'Projected Spend': { 'value': 95 }, 'Spend': { 'value': 200 }, 'Clicks': { 'value': 10 }, 'CPC': { 'value': 9 }, 'Applies': { 'value': 3 }, 'CPA': { 'value': 30 }, 'Hires': { 'value': 1 }, 'CPH': { 'value': 90 }

    // },
    // {
    //     "id": 14,
    //     'Campaign': { 'value': 'Argentina' }, 'Status': { 'value': 'Active' }, 'Budget': { 'value': 100 }, 'Projected Spend': { 'value': 95 }, 'Spend': { 'value': 90 }, 'Clicks': { 'value': 10 }, 'CPC': { 'value': 9 }, 'Applies': { 'value': 3 }, 'CPA': { 'value': 30 }, 'Hires': { 'value': 1 }, 'CPH': { 'value': 90 }

    // },
    // {
    //     "id": 15,
    //     'Campaign': { 'value': 'Argentina' }, 'Status': { 'value': 'Active' }, 'Budget': { 'value': 100 }, 'Projected Spend': { 'value': 95 }, 'Spend': { 'value': 90 }, 'Clicks': { 'value': 10 }, 'CPC': { 'value': 9 }, 'Applies': { 'value': 3 }, 'CPA': { 'value': 30 }, 'Hires': { 'value': 1 }, 'CPH': { 'value': 90 }

    // }
  ],
};

const COMPARE_DATA = [
  {
    Date: { value: "2023-01-01" },
    Spend: { value: 1000 },
    Jobs: { value: 500 },
  },
  {
    Date: { value: "2023-01-02" },
    Spend: { value: 2000 },
    Jobs: { value: 1000 },
  },
  {
    Date: { value: "2023-01-03" },
    Spend: { value: 3000 },
    Jobs: { value: 1500 },
  },
  {
    Date: { value: "2023-01-04" },
    Spend: { value: 500 },
    Jobs: { value: 250 },
  },
  {
    Date: { value: "2023-01-05" },
    Spend: { value: 700 },
    Jobs: { value: 350 },
  },
  {
    Date: { value: "2023-01-06" },
    Spend: { value: 4000 },
    Jobs: { value: 2000 },
  },
  {
    Date: { value: "2023-01-07" },
    Spend: { value: 300 },
    Jobs: { value: 150 },
  },
];

const TRENDS_ANALYSIS_DATA = [
  {
    Date: { value: "2023-01-01" },
    current: { value: 1 },
    previous: { value: 1 },
  },
  {
    Date: { value: "2023-01-02" },
    current: { value: 2 },
    previous: { value: 3 },
  },
  {
    Date: { value: "2023-01-03" },
    current: { value: 5 },
    previous: { value: 7 },
  },
  {
    Date: { value: "2023-01-04" },
    current: { value: 7 },
    previous: { value: 10 },
  },
  {
    Date: { value: "2023-01-05" },
    current: { value: 2 },
    previous: { value: 3 },
  },
  {
    Date: { value: "2023-01-06" },
    current: { value: 5 },
    previous: { value: 7 },
  },
  {
    Date: { value: "2023-01-08" },
    current: { value: 7 },
    previous: { value: 10 },
  },
  {
    Date: { value: "2023-01-09" },
    current: { value: 1 },
    previous: { value: 1 },
  },
  {
    Date: { value: "2023-01-10" },
    current: { value: 2 },
    previous: { value: 3 },
  },
  {
    Date: { value: "2023-01-11" },
    current: { value: 5 },
    previous: { value: 7 },
  },
  {
    Date: { value: "2023-01-12" },
    current: { value: 7 },
    previous: { value: 10 },
  },
  {
    Date: { value: "2023-01-13" },
    current: { value: 2 },
    previous: { value: 3 },
  },
  {
    Date: { value: "2023-01-14" },
    current: { value: 5 },
    previous: { value: 7 },
  },
  {
    Date: { value: "2023-01-15" },
    current: { value: 7 },
    previous: { value: 10 },
  },
];

const PUBLISHER_ANALYSIS_DATA = [
  {
    Publisher: { value: "Indeed" },
    Applies: { value: 1000 },
    CPA: { value: 4.5 },
  },
  {
    Publisher: { value: "Monster" },
    Applies: { value: 2000 },
    CPA: { value: 2.4 },
  },
  {
    Publisher: { value: "ZipRecruiter" },
    Applies: { value: 3000 },
    CPA: { value: 3.5 },
  },
  {
    Publisher: { value: "LinkedIn" },
    Applies: { value: 500 },
    CPA: { value: 5.0 },
  },
  {
    Publisher: { value: "Other" },
    Applies: { value: 700 },
    CPA: { value: 6.0 },
  },
];

const HIRING_FUNNEL_DATA = [
  {
    clicks: { value: 100 },
    apply_start: { value: 70 },
    applies: { value: 30 },
    hires: { value: 10 },
  },
];

const SOURCE_WISE_SPEND = [
  { 'Date': { 'value': '2023-01-01' }, 'career_site': { 'value': 1 }, 'organic': { 'value': 1 }, 'paid': { 'value': 1 } },
  { 'Date': { 'value': '2023-01-02' }, 'career_site': { 'value': 2 }, 'organic': { 'value': 3 }, 'paid': { 'value': 5 } },
  { 'Date': { 'value': '2023-01-03' }, 'career_site': { 'value': 5 }, 'organic': { 'value': 7 }, 'paid': { 'value': 9 } },
  { 'Date': { 'value': '2023-01-04' }, 'career_site': { 'value': 8 }, 'organic': { 'value': 10 }, 'paid': { 'value': 13 } }
]

const StyledContainer = styled.div`
  display: flex;
  height: calc(100vh - 56px);
`;

const SideNavbarWrapper = styled.div`
  width: 64px;
  background: #fff;
  color: #e2e8f0;
  border-right: 1px solid #e2e8f0;
  padding: 12px;
  ${(props) =>
    props.closed &&
    css`
      display: none;
      transition: opacity 1s ease-out;
    `}
`;
const Breaker = styled.div`
  flex-basis: 100%;
  height: 16px;
`;
const MainContentWrapper = styled.div`
  background: #f5f5f5;
  display: flex;
  flex-wrap: wrap;
  padding: 0px 16px;
  flex: 1;
  padding-top: 16px;
  padding-bottom: 16px;
  overflow-y: auto;
  max-width: calc(100vw - 64px);
`;
const GlobalContainer = styled.div`
  font-family: "San Francisco";
  background-color: "red";
`;

const NavButton = styled.div`
  color: #4b5563;
  font-size: 14px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 400;
  margin-bottom: 8px;
  ${(props) =>
    props.active &&
    css`
      background: #303f9f;
      border-radius: 6px;
      color: #fff;
      font-weight: 600;
      img {
        filter: brightness(0) invert(1);
      }
    `}
`;

const fonts = [
  {
    face: "San Francisco",
    url: "https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-regular-webfont.woff",
  },
  {
    face: "San Francisco",
    url: "https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-ultralight-webfont.woff",
  },
  {
    face: "San Francisco",
    url: "https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-thin-webfont.woff",
  },
  {
    face: "San Francisco",
    url: "https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-medium-webfont.woff",
  },
  {
    face: "San Francisco",
    url: "https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-semibold-webfont.woff",
  },
  {
    face: "San Francisco",
    url: "https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-regular-webfont.woff",
  },
];

function App() {
  const [isOpen, setIsOpen] = useState(true);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div id="App">
      <ComponentsProvider themeCustomizations={{ fontSources: fonts }}>
        <GlobalContainer>
          <Navbar toggleDrawer={toggleDrawer}></Navbar>
          <StyledContainer>
            <Sidenavbar
              className={`drawer_container ${!isOpen ? "exit" : ""}`}
              isOpen={isOpen}
            ></Sidenavbar>
            <MainContent></MainContent>
          </StyledContainer>
        </GlobalContainer>
      </ComponentsProvider>
    </div>
  );
}
export default App;

export function Navbar({ toggleDrawer }) {
  return (
    <div
      style={{
        height: 56,
        backgroundColor: "#1C2536",
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid #E2E8F0",
        padding: "0px 20px 0px 20px",
      }}
    >
      <FaBars onClick={toggleDrawer} style={{ color: "#FFFFFF" }}></FaBars>
      <img src={Logo} style={{ marginLeft: "24px" }} />
    </div>
  );
}

export function TopSubheader() {
  return (
    <div
      style={{
        padding: "0px 20px 0px 8px",
        fontWeight:"400"
      }}
    >
      <h5 style={{fontSize:"1.2rem",clear:"both",margin:0,marginTop:"0.4rem",fontWeight:"500"}}><strong>Welcome,</strong> Akash</h5>
      <p style={{marginTop:"0.4rem",marginBottom:"0.4rem"}}>Track, manage and forecast your jobs performance etc</p>
    </div>
  );
}

export function Sidenavbar({ isOpen }) {
  return (
    <SideNavbarWrapper closed={!isOpen}>
      <NavButton active>
        {" "}
        <img src={Dashboard} />
      </NavButton>
      <NavButton>
        <img src={Report} />
      </NavButton>
      <NavButton>
        <img src={Users} />
      </NavButton>
    </SideNavbarWrapper>
  );
}

export function MainContent() {
  const summaryData = [
    {
      name: "Clients",
      stats: "Underpacing by 15%",
      value: "1,28,000",
      icon: "spend",
    },
    {
      name: "Campaigns",
      stats: "Underpacing by 15%",
      value: "$3.8",
      icon: "cpc",
    },
    { name: "Jobs", stats: "Underpacing by 15%", value: "$8.5", icon: "cpa" },
    {
      name: "Sponsored Jobs",
      stats: "Underpacing by 15%",
      value: "$19.6",
      icon: "cph",
    },
  ];

  return (
    <MainContentWrapper>
      {/* <Button>Primary</Button> */}
      <TopSubheader></TopSubheader>
      <Breaker/>
      <MainSummaryWidget data={summaryData} style={{ width: "100%" }} />
      <SpendTrendsWidget data={SPEND_TRENDS_DATA} style={{ width: "100%" }} />
      <Breaker/>
      <HiringFunnel hiringFunnel={HIRING_FUNNEL_DATA} style={{ width: "100%" }}/>
      <CompareWidget compareData={COMPARE_DATA} style={{ width: "100%" }}/>
      <Breaker/>
      <RationalDistributionWidget data={PUBLISHER_ANALYSIS_DATA} style={{ width: "100%" }}/>
      <Breaker/>
      <SourceWiseSpend sourceWiseSpend={SOURCE_WISE_SPEND} style={{ width: "100%" }}/>
      <PublisherAnalysisWidget data={PUBLISHER_ANALYSIS_DATA} style={{ width: "100%" }}/>
      <Breaker/>
      <TrendsAnalysis data={TRENDS_ANALYSIS_DATA} style={{ width: "100%" }}/>
      <Breaker/>
      <PerformanceMetrics data={PERFORMANCE_METRICS} style={{ width: "100%" }}/>
    </MainContentWrapper >
  );
}
