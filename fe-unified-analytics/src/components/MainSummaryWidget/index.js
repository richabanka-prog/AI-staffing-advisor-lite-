import React from "react";
import "./style.css";
import Jobgroupicon from "../Svgs/Jobgroupicon";
import Clienticon from "../Svgs/ClientIcon";
import CampaignIcon from "../Svgs/CampaignIcon";
import TotaljobsIcon from "../Svgs/TotalJobsIcon";
import SponsoredJob from "../Svgs/SponsoredJob";
import {FontStyles,GlobalStyle} from "../../styles/GlobalStyles";

const MainSummaryWidget = ({data}) => {
  const summaryIcon=(icon)=>{
    switch (icon) {
      case 'Clients':
        return <Clienticon/>
      case 'SponsoredJobs':
          return <SponsoredJob/>   
      case 'Campaigns':
          return <CampaignIcon/>
      case 'TotalJobs':
          return <TotaljobsIcon/>
      case 'JobGroups':
          return <Jobgroupicon/>     
      default:
        break;
    }
  }
  return (
    <div className="summaryWrapper">
      <FontStyles/>
  <GlobalStyle/>
      {data.map((e,index) => (
        <div className={index===data.length-1?'lastWidget ':index===0?'firstWidget widget':'widget'} key={index}>
          <span className="widgetIcon">
          {summaryIcon(e.icon)}    
          </span>
          <span className="widgetInfo">
            <div className="widgetInfoName">{e.name}</div>
            <div className="widgetInfoValue">{e.value}</div>
          </span>
        </div>
      ))}
    </div>
  );
};

export default MainSummaryWidget;
