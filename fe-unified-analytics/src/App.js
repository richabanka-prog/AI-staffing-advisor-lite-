import "./App.css";
import { LookerEmbedSDK } from "@looker/embed-sdk";
import { ComponentsProvider, Heading, Span } from "@looker/components";
import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FaBars } from 'react-icons/fa';


const StyledContainer = styled.div`
  display: flex;
  height: calc( 100vh - 56px);
`;

const SideNavbarWrapper = styled.div`
  width: 220px;
  background: #fff;
  color : #E2E8F0;
  border : 1px #E2E8F0;
`;

const MainContentWrapper = styled.div`
  background: #F5F5F5;
  flex: 1 0 auto;
`

function App() {
  return (
    <div id="App">
      <ComponentsProvider>
        <Navbar></Navbar>
        <StyledContainer>
          <Sidenavbar></Sidenavbar>
          <MainContent></MainContent>
        </StyledContainer>
      </ComponentsProvider>
    </div>
  );
}
export default App;


export function Navbar(){
  return (
    <div style={{    height: 56,
      backgroundColor: "#fff",
      display: "flex",
      width: "100%",
      alignItems: "center",
      border: "1px solid #E2E8F0",
      padding: "0px 20px 0px 20px"}}> <FaBars></FaBars> Header ...</div>
  )
}

export function Sidenavbar(){
  return (
    <SideNavbarWrapper>
      Side Navbar
    </SideNavbarWrapper>
  )
}

export function MainContent(){
  return (
    <MainContentWrapper>
      MainContent
    </MainContentWrapper>
  )
}