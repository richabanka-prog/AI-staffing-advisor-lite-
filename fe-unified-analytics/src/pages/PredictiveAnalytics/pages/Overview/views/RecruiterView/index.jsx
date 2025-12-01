import React, { useMemo } from "react";
import styled from "styled-components";
import OrdersOverviewWidget from "./components/OrdersOverviewWidget";
import PerformanceOverviewWidget from "./components/PerformanceOverviewWidget";
import RecruiterOverviewWidget from "./components/RecruiterOverviewWidget";
import ClientCategoryWidget from "./components/ClientCategoryWidget";
import InsightsWidget from "./components/InsightsWidget";
import mockData from "../../../../../../mockData/mockData.json";

const RecruiterViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  width: 100%;
`;

const FirstRow = styled.div`
  display: flex;
  gap: 1.5rem;
  width: 100%;
`;

const SecondRow = styled.div`
  display: flex;
  gap: 1.5rem;
  width: 100%;
  max-height: 600px;
`;

const WidgetWrapper = styled.div`
  flex: ${props => props.flex || 1};
  min-height: 300px;
  max-height: ${props => props.maxHeight || 'none'};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const RecruiterView = ({ selectedPersona }) => {
  const recruiterData = useMemo(() => {
    if (!selectedPersona?.email) return null;
    
    return mockData.recruiters.find(
      recruiter => recruiter.email === selectedPersona.email
    );
  }, [selectedPersona]);

  const recruiterDetails = useMemo(() => {
    if (!selectedPersona?.email) return null;
    
    return mockData.recruiter_details?.[selectedPersona.email]?.metrics || null;
  }, [selectedPersona]);

  const recruiterInsights = useMemo(() => {
    if (!selectedPersona?.email) return [];
    
    // Filter insights from insights_summary.all_insights where entity matches the recruiter email
    return mockData.insights_summary?.all_insights?.filter(
      insight => insight.entity === selectedPersona.email
    ) || [];
  }, [selectedPersona]);

  if (!selectedPersona) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100%',
        color: '#666'
      }}>
        Please select a recruiter from the dropdown
      </div>
    );
  }

  return (
    <RecruiterViewContainer>
      <FirstRow>
        <WidgetWrapper flex="0 0 25%">
          <OrdersOverviewWidget 
            recruiterData={recruiterData}
            recruiterDetails={recruiterDetails}
          />
        </WidgetWrapper>
        <WidgetWrapper flex="1">
          <PerformanceOverviewWidget 
            recruiterData={recruiterData}
            recruiterDetails={recruiterDetails}
            benchmarks={mockData.benchmarks}
          />
        </WidgetWrapper>
        <WidgetWrapper flex="1">
          <RecruiterOverviewWidget 
            recruiterData={recruiterData}
            recruiterDetails={recruiterDetails}
            allRecruitersDetails={mockData.recruiter_details}
          />
        </WidgetWrapper>
        <WidgetWrapper flex="1">
          <ClientCategoryWidget 
            recruiterData={recruiterData}
            recruiterDetails={recruiterDetails}
          />
        </WidgetWrapper>
      </FirstRow>

      <SecondRow>
        <WidgetWrapper flex="1">
          <InsightsWidget insights={recruiterInsights} />
        </WidgetWrapper>
      </SecondRow>
    </RecruiterViewContainer>
  );
};

export default RecruiterView;

