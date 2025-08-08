import styled from 'styled-components';

export const PerformanceAnalysisContainer = styled.div`
  background-color: #fff;
  border-radius: 8px;
  padding: 16px 24px;
  border: 1px solid #e0e0e0;
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "2rem"};
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
export const LegendLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
`;
export const Bullet = styled.div` 
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${props => props.color};
  opacity: 0.7;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
`;
export const ChartContainer = styled.div`
  /* width: 100%;
  display: flex;
  flex-direction: column; */
`;