import React from "react";
import Jobgroupicon from "../Svgs/Jobgroupicon";
import Clienticon from "../Svgs/ClientIcon";
import CampaignIcon from "../Svgs/CampaignIcon";
import TotaljobsIcon from "../Svgs/TotalJobsIcon";
import SponsoredJob from "../Svgs/SponsoredJob";
import styled from "styled-components";
import { FontStyles, GlobalStyle } from "../../styles/GlobalStyles";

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
  const Label = styled.div`
    font-weight: 500;
    font-size: 14px;
    color: #6b7280;
  `;
  const ValueSm = styled.div`
    font-weight: 500;
    font-size: 16px;
    color: #252f3f;
  `;
  const ValueH5Reg = styled.div`
    font-weight: 400;
    font-size: 24px;
    color: #252f3f;
  `;
  const ValueH5Bold = styled(ValueH5Reg)`
    font-weight: 600;
  `;
  const ValueH6 = styled.div`
    font-weight: 600;
    font-size: 20px;
    color: #252f3f;
  `;
  const Icon = styled.span`
    height: 42px;
    width: 42px;
    background: rgba(0, 184, 201, 0.15);
    border-radius: 6px;
    margin: 24px 18px;
  `;
  const SummaryWidgetWrapper = styled.div`
    display: flex;
    width: 100%;
    min-width: 1096px;
    height: 96px;
    border-radius: 12px;
  `;
  const Widget = styled.div`
    display: flex;
    width: 100%;
    height: 96px;
    background: #ffffff;
    border-top: 1.7px solid #e2e8f0;
    border-left: 1.7px solid #e2e8f0;
    border-bottom: 1.7px solid #e2e8f0;
    max-width: 202px;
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
