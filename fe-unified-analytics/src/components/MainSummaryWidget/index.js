import React from "react";
import SpendIcon from "./assets/Spend";
import CPAIcon from "./assets/Cpa";
import CPCIcon from "./assets/Cpc";
import CPHIcon from "./assets/Cph";
import styled from "styled-components";
import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";
import { Label, ValueH6, Icon, Anchor, ValueH7Med} from "../../styles/Typography";

const MainSummaryWidget = ({ data }) => {
  const summaryIcon = (icon) => {
    console.log(icon)
    switch (icon) {
      case "spend":
        return <SpendIcon />;
      case "cpc":
        return <CPCIcon />;
      case "cpa":
        return <CPAIcon />;
      case "cph":
        return <CPHIcon />;
      default:
        break;
    }
  };
  


  const SummaryWidgetWrapper = styled.div`
    display: flex;
    flex-direction:column;
    max-width: ${props => props.maxWidth ? props.maxWidth : "1096px"};
    height: 96px;
    border-radius: 0px;
    flex:0.20;
    margin-right:16px;
  `;
  // Uncomment for react run
    
    const Widget = styled.div`
    display: flex;
    width: 100%;
    padding: 18px 4px;
    background: #ffffff;
    border-left: 1px solid #e2e8f0;
    border-right: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
    align-items: center;
  `; 
    const SummaryWidgetHeader = styled.div`
    display: flex;
    flex-direction:row;
    width: 100%;
    justify-content:space-between;
    background:#fff;
    padding:16px 20px;
    border-top-left-radius: 0.5rem;
    border-top-right-radius: 0.5rem;
    border-left: 1px solid #e2e8f0;
    border-right: 1px solid #e2e8f0;
    border-top: 1px solid #e2e8f0;
  `;
 

  // For looker customisation
  /* const Widget = styled.div`
  display: flex;
  border-left:0px;
  border-right:0px;
  border-top: 1px solid #e2e8f0;
  padding: 16px 4px;
  background: #ffffff;
  align-items: center;
`;
  const SummaryWidgetHeader = styled.div`
    display: flex;
    flex-direction:row;
    justify-content:space-between;
    background:#fff;
    padding: 12px 20px 16px 20px;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    border-left: 0px solid #e2e8f0;
    border-right: 0px solid #e2e8f0;
    border-top: 0px solid #e2e8f0;
  `; */
  // For looker customisation ends

  const FirstWidget = styled(Widget)`
    border-top: 1px solid #e2e8f0;
    border-top-left-radius: 0px;
    border-top-right-radius: 0px;
  `;
  const LastWidget = styled(Widget)`
    border-bottom-left-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
  `;
  const Label = styled.div`
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 24px;
    color: #374151;
  `;
  const Title = styled.div`
  font-style: normal;
  font-weight: 600;
  font-size: 0.9rem;
  line-height: 24px;
  color: #374151;
`;

  const ValueH6 = styled.div`
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 14px;
    color: #6B7280;
  `;
  const ValueH7Med = styled.div`
    font-weight: 600;
    font-size: 18px;
    color: #252F3F;
    margin-right:20px;
  `;
  const Icon = styled.div`
    background:transparent;
    padding:0 16px;
  `;
  const Span = styled.div`
    width:100%;
  `;
  return (
    <SummaryWidgetWrapper>
      <FontStyles />
      <GlobalStyle />
      <SummaryWidgetHeader>
              <Title>Overview</Title>
              <Anchor>View more</Anchor>
      </SummaryWidgetHeader>
      {data.map((e, index) => {
         if (index === 0) {
          return (
            <FirstWidget>
              <Icon>{summaryIcon(e.icon)}</Icon>
              <Span>
                <Label>{e.name}</Label>
                <ValueH6>{e.stats}</ValueH6>
              </Span>
              <ValueH7Med>{e.value}</ValueH7Med>
            </FirstWidget>
          );
        }
        if (index === data.length - 1) {
          return (
            <LastWidget>
              <Icon>{summaryIcon(e.icon)}</Icon>
              <Span>
                <Label>{e.name}</Label>
                <ValueH6>{e.stats}</ValueH6>
              </Span>
              <ValueH7Med>{e.value}</ValueH7Med>
            </LastWidget>
          );
        }
        return (
          <Widget>
            <Icon>{summaryIcon(e.icon)}</Icon>
            <Span>
              <Label>{e.name}</Label>
              <ValueH6>{e.stats}</ValueH6>
            </Span>
            <ValueH7Med>{e.value}</ValueH7Med>
          </Widget>
        );
      })}
    </SummaryWidgetWrapper>
  );
};

export default MainSummaryWidget;
