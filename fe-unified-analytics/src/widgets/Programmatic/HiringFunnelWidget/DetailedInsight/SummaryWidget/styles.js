import styled from "styled-components";

export const SummaryWidgetContainer = styled.div`
  background: #ffffff;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 16px 12px 16px;
  border-bottom: 1px solid #F3F4F6;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem 1.5rem;
  padding: 16px;
  flex: 1;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const MetricCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const MetricTitle = styled.h4`
 color: #252F3F;
 font-size: 14px;
 font-weight: 500;
 line-height: 30px;
`;

export const MetricValue = styled.h2`
 color: #252F3F;
 font-size: 18px;
 font-weight: 600;
 line-height: 30px;
 word-wrap: break-word;
`;

export const MetricChange = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
  
  color: ${props => {
    switch (props.trendType) {
      case 'positive':
        return '#059669';
      case 'negative':
        return '#DC2626';
      default:
        return '#6B7280';
    }
  }};
`;

