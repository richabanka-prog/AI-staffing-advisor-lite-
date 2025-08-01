import styled from 'styled-components';

export const SourcePerformanceBreakdownContainer = styled.div`
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "20px"};
  height: 100%;
  flex: 1;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  border-bottom: 1px solid #E2E8F0;
`;
export const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
`;

export const Tab = styled.button`
  font-size: 14px;
  padding: 0.5rem 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${props => props.isActive ? '#303F9F' : '#3D4759'};
  font-weight: ${props => props.isActive ? '600' : '400'};
  border-bottom: ${props => props.isActive ? '2px solid #303F9F' : 'none'};
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
`;
export const MetricsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 5rem;
`;

export const MetricHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricLabel = styled.div`
  font-weight: 500;
  font-size: 12px;
  line-height: 1.5;
  color: #3D4759;
`;

export const MetricValue = styled.div`
  font-weight: 600;
  font-size: 18px;
  line-height: 1.56;
  color: #3D4759;
`;

export const ChangeIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 1.2;
  color: #6B7280;
`;

export const ChartContainer = styled.div`
  flex: 1;
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
`;
