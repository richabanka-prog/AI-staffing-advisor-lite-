import React from "react";
import Jobgroupicon from "../Svgs/Jobgroupicon";
import Clienticon from "../Svgs/ClientIcon";
import CampaignIcon from "../Svgs/CampaignIcon";
import TotaljobsIcon from "../Svgs/TotalJobsIcon";
import SponsoredJob from "../Svgs/SponsoredJob";
import styled from "styled-components";
import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";
import { Label, ValueH6, Icon} from "../../styles/Typography"

const MainSummaryWidget = ({ data }) => {
  const summaryIcon = (icon) => {
    switch (icon) {
      case "Clients":
        return <Clienticon />;
      case "SponsoredJobs":
        return <SponsoredJob />;
      case "Campaigns":
        return <CampaignIcon />;
      case "TotalJobs":
        return <TotaljobsIcon />;
      case "JobGroups":
        return <Jobgroupicon />;
      default:
        break;
    }
  };
  
  const SummaryWidgetWrapper = styled.div`
    display: flex;
    width: 100%;
    max-width: ${props => props.maxWidth ? props.maxWidth : "1096px"};
    height: 96px;
    border-radius: 12px;
  `;
  const Widget = styled.div`
    max-width: ${props => props.maxWidth ? props.maxWidth : "202px"};
    display: flex;
    width: 100%;
    height: 96px;
    background: #ffffff;
    border-top: 1.7px solid #e2e8f0;
    border-left: 1.7px solid #e2e8f0;
    border-bottom: 1.7px solid #e2e8f0;
    align-items: center;
  `;
  const FirstWidget = styled(Widget)`
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
  `;
  const LastWidget = styled(Widget)`
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
  `;

  return (
    <SummaryWidgetWrapper>
      <FontStyles />
      <GlobalStyle />
      {data.map((e, index) => {
         if (index === 0) {
          return (
            <FirstWidget>
              <Icon>{summaryIcon(e.icon)}</Icon>
              <span>
                <Label>{e.name}</Label>
                <ValueH6>{e.value}</ValueH6>
              </span>
            </FirstWidget>
          );
        }
        if (index === data.length - 1) {
          return (
            <LastWidget>
              <Icon>{summaryIcon(e.icon)}</Icon>
              <span>
                <Label>{e.name}</Label>
                <ValueH6>{e.value}</ValueH6>
              </span>
            </LastWidget>
          );
        }
        return (
          <Widget>
            <Icon>{summaryIcon(e.icon)}</Icon>
            <span>
              <Label>{e.name}</Label>
              <ValueH6>{e.value}</ValueH6>
            </span>
          </Widget>
        );
      })}
    </SummaryWidgetWrapper>
  );
};

export default MainSummaryWidget;
