import React, { useMemo } from "react";
import styled from "styled-components";
import RecruiterOverviewWidget from "./components/RecruiterOverviewWidget";
import OrdersOverviewWidget from "./components/OrdersOverviewWidget";
import PerformanceOverviewWidget from "./components/PerformanceOverviewWidget";
import RecruiterBandwidthWidget from "./components/RecruiterBandwidthWidget";
import ManagerInsightsWidget from "./components/ManagerInsightsWidget";
import RecommendedReallocationWidget from "./components/RecommendedReallocationWidget";
import OrderPerformanceBreakdownWidget from "./components/OrderPerformanceBreakdownWidget";
import mockDataManager from "../../../../../../mockData/mockDataManager.json";

const ManagerViewContainer = styled.div`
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
  max-height: 500px;
`;

const ThirdRow = styled.div`
  display: flex;
  gap: 1.5rem;
  width: 100%;
  max-height: 600px;
`;

const FourthRow = styled.div`
  display: flex;
  gap: 1.5rem;
  width: 100%;
  max-height: 500px;
`;

const WidgetWrapper = styled.div`
  flex: ${props => props.flex || 1};
  min-height: 300px;
  max-height: ${props => props.maxHeight || 'none'};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const ManagerView = ({ selectedPersona }) => {
  const managerData = useMemo(() => {
    if (!selectedPersona?.email) return null;
    
    return mockDataManager.managers.find(
      manager => manager.manager_id === selectedPersona.email
    );
  }, [selectedPersona]);

  const companyBenchmarks = mockDataManager.company_summary;

  if (!selectedPersona) {
    return (
      <ManagerViewContainer>
        <div style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
          Please select a manager.
        </div>
      </ManagerViewContainer>
    );
  }

  return (
    <ManagerViewContainer>
      <FirstRow>
        <WidgetWrapper flex="1">
          <RecruiterOverviewWidget 
            managerData={managerData}
            companyBenchmarks={companyBenchmarks}
          />
        </WidgetWrapper>
        <WidgetWrapper flex="1">
          <OrdersOverviewWidget 
            managerData={managerData}
            companyBenchmarks={companyBenchmarks}
          />
        </WidgetWrapper>
        <WidgetWrapper flex="1">
          <PerformanceOverviewWidget 
            managerData={managerData}
            companyBenchmarks={companyBenchmarks}
          />
        </WidgetWrapper>
      </FirstRow>

      <SecondRow>
        <WidgetWrapper flex="1">
          <RecruiterBandwidthWidget 
            managerData={managerData}
          />
        </WidgetWrapper>
      </SecondRow>

      <ThirdRow>
        <WidgetWrapper flex="1">
          <ManagerInsightsWidget 
            managerData={managerData}
          />
        </WidgetWrapper>
      </ThirdRow>

      <FourthRow>
        <WidgetWrapper flex="1">
          <RecommendedReallocationWidget 
            managerData={managerData}
          />
        </WidgetWrapper>
        <WidgetWrapper flex="1">
          <OrderPerformanceBreakdownWidget 
            managerData={managerData}
          />
        </WidgetWrapper>
      </FourthRow>
    </ManagerViewContainer>
  );
};

export default ManagerView;
