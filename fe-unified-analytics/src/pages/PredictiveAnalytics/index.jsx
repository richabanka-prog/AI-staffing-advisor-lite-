import { useState, useMemo } from "react";
import {
  PredictiveAnalyticsContainer,
  FiltersContainer,
  TabsContainer,
  Tab,
} from "./styles";

import Analytics from "./pages/Analytics";
import InsightsRecommendations from "./pages/InsightsRecommendations";
import DetailedInsights from "./pages/DetailedInsights";
import Subheader from "../../components/common/Subheader";
import AdvancedFilters from "./components/AdvancedFilters";

import { getAdvancedFilterOptions } from "./helpers";

import data from "./predictions.csv";
import sourcerData from "./predictions_with_source.csv";
import insightsData from "./insights_and_recommendations.json";

const tabs = [
  { title: 'Analytics' },
  { title: 'Insights and recommendations' },
]

const PredictiveAnalytics = () => {
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [insightSelected, setInsightSelected] = useState(null);
  const [isDetailedInsightsOpen, toggleDetailedInsights] = useState(false);

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions()
  }, [])

  return (
    <PredictiveAnalyticsContainer>
      {
        !isDetailedInsightsOpen && (
          <>
            <Subheader
              title="Predictive Analytics"
              showSaveSchedule={false}
              showDatepicker={false}
            />
            <FiltersContainer>
              <AdvancedFilters
                filters={advancedFilterOptions}
                data={data}
                sourcerData={sourcerData}
                className="PredictiveAnalyticsFilters"
                disabled={false}
                value={advancedFilters}
                fetchSuggestionsFromParent={false}
                onChange={setAdvancedFilters}
              />
            </FiltersContainer>
            <TabsContainer>
              {tabs.map((tab, index) => (
                <Tab
                  key={tab.title}
                  isActive={activeTab.title === tab.title}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab?.title}
                </Tab>
              ))}
            </TabsContainer>
            {activeTab.title === tabs[0].title && <Analytics filters={advancedFilters} />}
            {activeTab.title === tabs[1].title && (
              <InsightsRecommendations
                data={insightsData}
                onDetailedInsights={(insight) => {
                  setInsightSelected(insight)
                  toggleDetailedInsights(true)
                }}
              />
            )}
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