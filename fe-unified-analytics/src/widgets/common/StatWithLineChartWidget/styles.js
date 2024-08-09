import styled from "styled-components";

export const StatWithLineChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1.3rem"};
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
`;
export const Header = styled.div``;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  flex: 1;
  padding: 1rem 0;
  justify-content: space-between;
`;
export const StatsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 1rem;
`;
export const StatText = styled.p`
  color: #374151;
  font-size: 1.1rem;
  font-weight: 600;
`;
export const ChartContainer = styled.div``;
