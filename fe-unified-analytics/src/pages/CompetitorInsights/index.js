import React from "react";

import {
  UnifiedViewContainer,
  ContentContainer,
} from "./styles";

import Updates from "../../widgets/CompetitorInsights/Updates";
import { UPDATES_CONFIG, UPDATES_DATA } from "../../configs/CompetitorInsights/Updates";
import BarChartWidget from "../../widgets/common/BarChartWidget";
import { COMPETITORS_JOB_QUALITY_CONFIG, COMPETITORS_JOB_QUALITY_DATA } from "../../configs/CompetitorInsights/CompetitorsJobQuality";
import { LOCATION_WISE_CHANGE_CONFIG, LOCATION_WISE_CHANGE_DATA } from "../../configs/CompetitorInsights/LocationWiseChange";
import { TOP_COMPETITORS_CONFIG, TOP_COMPETITORS_DATA } from "../../configs/CompetitorInsights/TopCompetitors";
import CompetitorTrendWidget from "../../widgets/CompetitorInsights/CompetitorTrend";
import { COMPETITOR_TREND_CONFIG, COMPETITOR_TREND_DATA } from "../../configs/CompetitorInsights/CompetitorTrend";
import TopCompetitorWidget from "../../widgets/CompetitorInsights/TopCompetitors";
import LocationWiseChangeWidget from "../../widgets/CompetitorInsights/LocationWiseChangeWidget";

const CompetitorInsights = () => {
  return (
    <UnifiedViewContainer>
      <ContentContainer>
        <div style={{ display: "flex", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "50vh", flex: "1" }}>
            <Updates
              config={UPDATES_CONFIG}
              data={UPDATES_DATA}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh", flex: "2" }}>
            <CompetitorTrendWidget
              config={COMPETITOR_TREND_CONFIG}
              data={COMPETITOR_TREND_DATA}
              filters={{
                tab: "Salary"
              }}
              onTriggerLocalFilter={(val) => {
                console.log("trigger change", val)
              }}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem", height: "50vh", flex: "1" }}>
            <BarChartWidget
              data={COMPETITORS_JOB_QUALITY_DATA}
              config={COMPETITORS_JOB_QUALITY_CONFIG}
              uiConfig={{ width: 1378 }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "40vh", flex: "1" }}>
            <LocationWiseChangeWidget
              config={LOCATION_WISE_CHANGE_CONFIG}
              data={LOCATION_WISE_CHANGE_DATA}
              filters={{
                "metric": "job-postings",
                "competitors": "[{\"clients.client_name\":\"AT&T\",\"clients.client_id\":\"9b0fb9e1-bdc8-4470-ad52-98d52e27af82\"},{\"clients.client_name\":\"Comcast\",\"clients.client_id\":\"f96b94a2-09db-4d2c-9ffd-9e78d110ca43\"},{\"clients.client_name\":\"Spectrum\",\"clients.client_id\":\"c114e29d-7121-422f-8e80-02cc563f2e28\"},{\"clients.client_name\":\"T-Mobile\",\"clients.client_id\":\"6cc7cfe2-7a4a-4254-9824-fafb5ae1fb69\"},{\"clients.client_name\":\"Vitalia UK\",\"clients.client_id\":\"83939934-7213-456c-9afb-6275252bc907\"}]",
                "competitor": "Spectrum"
              }}
              onTriggerLocalFilter={(val) => {
                console.log("trigger change location", val)
              }}
            />
          </div>
          {/* <div style={{ display: "flex", gap: "1rem", height: "40vh", flex: "2" }}>
            <CompetitorBenefits
              config={COMPETITOR_BENEFITS_CONFIG}
            />
          </div> */}
        </div>
        <div style={{ display: "flex", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "55vh", flex: "1" }}>
            <TopCompetitorWidget
              data={TOP_COMPETITORS_DATA}
              config={TOP_COMPETITORS_CONFIG}
            />
          </div>
        </div>
        {/* <div style={{ display: "flex", flexDirection: "column", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "30vh" }}>
            <Updates
              config={UPDATES_CONFIG}
            />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "40vh" }}>
            <CompetitorBenefits
              config={COMPETITOR_BENEFITS_CONFIG}
            />
          </div>
        </div> */}

      </ContentContainer>
    </UnifiedViewContainer>
  );
};

export default CompetitorInsights;
