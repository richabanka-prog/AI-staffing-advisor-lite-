import styled from "styled-components";

export const EngagementComparisionWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
  justify-content: space-between;
`;

export const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem 0 1.5rem;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;

export const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

export const ChartsContainer = styled.div`
  display: flex;
  height: 100%;
  width: 100%;

  @media (max-width: 1024px) {
    flex-direction: column;
  }
`;

export const ChartContainer = styled.div`
  flex: 1;
  height: 100%;
  padding: 0 1.5rem 1rem 1.5rem;
`;

export const BarChartSection = styled.div`
  flex: 0 0 45%;
  min-width: 0;
  
  border-right: 1px solid #e2e8f0;

  @media (max-width: 1024px) {
    flex: 1;
  }
`;

export const LineChartSection = styled.div`
  flex: 1;
  min-width: 0;

  @media (max-width: 1024px) {
    flex: 1;
  }
`;

export const ChartHeader = styled.div`
  background: #f7fafc;
  padding: 0.5rem 1.5rem;
`;

export const ChartTitle = styled.div`
  color: #718096;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
`;
