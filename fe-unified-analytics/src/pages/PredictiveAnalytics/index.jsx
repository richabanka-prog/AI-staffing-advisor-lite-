import { useState } from "react";

import {
  PredictiveAnalyticsContainer,
  TabsContainer,
  Tab,
} from "./styles";

import Analytics from "./pages/Analytics";
import InsightsRecommendations from "./pages/InsightsRecommendations";
import DetailedInsights from "./pages/DetailedInsights";
import Subheader from "../../components/common/Subheader";

const tabs = [
  { title: 'Predictive Analytics' },
  { title: 'Insights and recommendations' },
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
            {
              activeTab.title === tabs[0].title && (
                <Analytics
                  onDetailedInsights={(d) => {
                    setActiveTab(tabs[1])
                    setInsightData(d)
                  }}
                />
              )
            }
            {
              activeTab.title === tabs[1].title && (
                <InsightsRecommendations
                  insight={insightData}
                  onDetailedInsights={(insight) => {
                    setInsightSelected(insight)
                    toggleDetailedInsights(true)
                  }}
                />
              )
            }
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
              setActiveTab(tabs[1])
            }}
          />
        )
      }
    </PredictiveAnalyticsContainer>
  );
}

export default PredictiveAnalytics;