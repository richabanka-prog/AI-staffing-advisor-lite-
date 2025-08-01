import { useState } from "react";

import {
  PredictiveAnalyticsContainer,
  TabsContainer,
  Tab,
  Body,
} from "./styles";

import Analytics from "./pages/Analytics";
import InsightsRecommendations from "./pages/InsightsRecommendations";
import DetailedInsights from "./pages/DetailedInsights";
import Settings from "./pages/Settings";
import Subheader from "../../components/common/Subheader";
import Overview from "./pages/Overview";

const tabs = [
  { title: "Overview" },
  { title: 'Predictive Analytics' },
  { title: 'Insights and recommendations' },
  { title: 'Settings' },
]

const PredictiveAnalytics = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [insightSelected, setInsightSelected] = useState(null);
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);
  const [insightData, setInsightData] = useState(null);

  return (
    <PredictiveAnalyticsContainer>
      {
        !isDetailedInsightsOpen && (
          <>
            <Subheader
              title="Predictive Analytics"
              showSaveSchedule={false}
            />
            <TabsContainer>
              {
                tabs.map((tab, index) => (
                  <Tab
                    key={tab.title}
                    isActive={activeTab.title === tab.title}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab?.title}
                  </Tab>
                ))
              }
            </TabsContainer>
            <Body>
              {
                activeTab.title === tabs[0].title && (
                  <Overview
                    onDetailedInsights={(d) => {
                      setActiveTab(tabs[1])
                      setInsightData(d)
                    }}
                  />
                )
              }
              {
                activeTab.title === tabs[1].title && (
                  <Analytics
                    onDetailedInsights={(d) => {
                      setActiveTab(tabs[1])
                      setInsightData(d)
                    }}
                  />
                )
              }
              {
                activeTab.title === tabs[2].title && (
                  <InsightsRecommendations
                    insight={insightData}
                    onDetailedInsights={(insight) => {
                      setInsightSelected(insight)
                      toggleDetailedInsights(true)
                    }}
                  />
                )
              }
              {
                activeTab.title === tabs[3].title && (
                  <Settings />
                )
              }
            </Body>
          </>
        )
      }
      {
        isDetailedInsightsOpen && (
          <DetailedInsights
            data={insightSelected}
            onClose={() => {
              toggleDetailedInsights(false)
              setInsightSelected(null)
              setActiveTab(tabs[2])
            }}
          />
        )
      }
    </PredictiveAnalyticsContainer>
  );
}

export default PredictiveAnalytics;