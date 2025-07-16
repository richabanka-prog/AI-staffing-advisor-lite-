import styled from 'styled-components';

export const RegionalPerformanceAnalysisContainer = styled.div`
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const MetricsContainer = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const Metrics = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Dropdowns = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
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
  width: 100%;
  display: flex;
  flex-direction: column;
`;
