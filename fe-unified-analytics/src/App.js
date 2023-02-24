import "./App.css";
import { LookerEmbedSDK } from "@looker/embed-sdk";
import { ComponentsProvider, Heading, Span, Button } from "@looker/components";
import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import { FaBars } from 'react-icons/fa';
import { GlobalStyle } from "./styles/GlobalStyles";
import MainSummaryWidget from "./components/MainSummaryWidget";


const StyledContainer = styled.div`
  display: flex;
  height: calc( 100vh - 56px);
`;

const SideNavbarWrapper = styled.div`
  width: 220px;
  background: #fff;
  color : #E2E8F0;
  border : 1px #E2E8F0;
  padding : 10px;
  ${props => props.closed && css`
   display : none;
   transition: opacity 1s ease-out;
  `}
`;

const MainContentWrapper = styled.div`
  background: #F5F5F5;
  flex: 1 0 auto;
  padding:0px 24px;
`


const GlobalContainer = styled.div`
  font-family : "San Francisco";
  background-color : "red";
`

const NavButton = styled.div`
  color: #4B5563;
  font-size: 14px;
  height: 40px;
  display: flex;
  align-items: center;
  margin-left: 10px;
  margin-right: 10px;
  font-weight : 400;
  ${props => props.active && css`
    background: #303F9F;
    border-radius: 6px;
    color: #fff;
    margin-left: 0px;
    padding-left: 10px;
    font-weight : 600;
;  `}
`

const fonts = [{
  face: 'San Francisco',
  url: 'https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-regular-webfont.woff'
},{
  face : 'San Francisco',
  url : 'https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-ultralight-webfont.woff'
},{
  face : 'San Francisco',
  url : 'https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-thin-webfont.woff'
},{
  face : 'San Francisco',
  url : 'https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-medium-webfont.woff'
},{
  face : 'San Francisco',
  url : 'https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-semibold-webfont.woff'
},{
  face : 'San Francisco',
  url : 'https://applesocial.s3.amazonaws.com/assets/styles/fonts/sanfrancisco/sanfranciscodisplay-regular-webfont.woff'
}]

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
            <Sidenavbar className={`drawer_container ${!isOpen ? "exit" : ""}`} isOpen={isOpen}></Sidenavbar>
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
    <div style={{
      height: 56,
      backgroundColor: "#fff",
      display: "flex",
      alignItems: "center",
      borderBottom: "1px solid #E2E8F0",
      padding: "0px 20px 0px 20px"
    }}> <FaBars onClick={toggleDrawer}></FaBars> Header ...</div>
  )
}

export function Sidenavbar({ isOpen }) {
  return (
    <SideNavbarWrapper closed={!isOpen}>
      <NavButton active>Dashboard</NavButton>
      <NavButton>Reports</NavButton>
      <NavButton>Manage Users</NavButton>
    </SideNavbarWrapper>
  )
}

export function MainContent() {
  const summaryData=[
    {name:'Clients',value:100000,icon:'Clients'},
    {name:'Campaigns',value:100000,icon:'Campaigns'},
    {name:'Jobs',value:100000,icon:'TotalJobs'},
    {name:'Sponsored Jobs',value:100000,icon:'SponsoredJobs'},
    {name:'Job groups',value:100000,icon:'JobGroups'},
  ]

  return (
    <MainContentWrapper>
      {/* <Button>Primary</Button> */}
      {/* <MainSummaryWidget data={summaryData}/> */}
    </MainContentWrapper>
  )
}