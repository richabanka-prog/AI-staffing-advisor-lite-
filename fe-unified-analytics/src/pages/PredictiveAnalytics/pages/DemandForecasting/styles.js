import styled from "styled-components";

export const DemandForecastingContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const ContentContainer = styled.div`
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  min-height: 0;
`;

export const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

export const HeaderSection = styled.div`
  margin-bottom: 2rem;
`;

export const HeaderTitle = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #1A202C;
  margin: 0 0 0.5rem 0;
  font-family: "San Francisco";
`;

export const HeaderSubtitle = styled.p`
  font-size: 14px;
  color: #718096;
  margin: 0;
  font-family: "San Francisco";
`;

export const FiltersSection = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding: 1rem;
  background: #F7FAFC;
  border-radius: 8px;
  border: 1px solid #E2E8F0;
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const FilterLabel = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #4A5568;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-family: "San Francisco";
`;

export const FilterSelect = styled.select`
  padding: 0.5rem;
  border: 1px solid #E2E8F0;
  border-radius: 6px;
  background: white;
  font-size: 14px;
  color: #2D3748;
  font-family: "San Francisco";
  min-width: 150px;
  
  &:focus {
    outline: none;
    border-color: #303F9F;
    box-shadow: 0 0 0 3px rgba(48, 63, 159, 0.1);
  }
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

export const MetricCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

export const MetricValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #1A202C;
  margin-bottom: 0.5rem;
  font-family: "San Francisco";
`;

export const MetricLabel = styled.div`
  font-size: 14px;
  color: #718096;
  margin-bottom: 0.75rem;
  font-family: "San Francisco";
`;

export const MetricChange = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: ${props => props.positive ? '#38A169' : props.negative ? '#E53E3E' : '#718096'};
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-family: "San Francisco";
`;

export const TrendIndicator = styled.span`
  font-size: 14px;
`;

export const ForecastGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

export const ForecastCard = styled.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

export const ForecastHeader = styled.div`
  padding: 1rem 1.5rem;
  background: #F7FAFC;
  border-bottom: 1px solid #E2E8F0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #1A202C;
    font-family: "San Francisco";
  }
`;

export const ForecastContent = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const ForecastMetric = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  span {
    font-size: 13px;
    color: #718096;
    font-family: "San Francisco";
  }
  
  strong {
    font-size: 16px;
    font-weight: 600;
    color: #1A202C;
    font-family: "San Francisco";
  }
`;

export const ChartsSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

export const ChartContainer = styled.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

export const ChartTitle = styled.div`
  padding: 1rem 1.5rem;
  background: #F7FAFC;
  border-bottom: 1px solid #E2E8F0;
  font-size: 16px;
  font-weight: 600;
  color: #1A202C;
  font-family: "San Francisco";
`;

export const InsightCard = styled.div`
  background: white;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

export const InsightHeader = styled.div`
  padding: 1rem 1.5rem;
  background: #F7FAFC;
  border-bottom: 1px solid #E2E8F0;
  
  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #1A202C;
    font-family: "San Francisco";
  }
`;

export const InsightContent = styled.div`
  padding: 1.5rem;
`;

export const RecommendationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const RecommendationItem = styled.div`
  font-size: 13px;
  color: #4A5568;
  line-height: 1.5;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-family: "San Francisco";
`;
