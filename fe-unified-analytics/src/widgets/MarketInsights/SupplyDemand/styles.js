import styled from "styled-components";

export const SupplyDemandWidgetContainer = styled.div`
  padding: 1rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;

`;
export const Header = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

export const Body = styled.div`
  display: flex;
  gap: 1.5rem;
  flex: 1;
  height: 100%;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-around;
`;
export const StatText = styled.p`
  color: #374151;
  font-size: 1.1rem;
  font-weight: 600;
`;
export const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
  flex: 3;
  overflow-x: hidden;
`;
export const Label = styled.label`
  display: flex;
  align-items: center;
  color: #4b5563;
  font-weight: 400;
  font-size: 0.8rem;
  gap: 0.5rem;
`;
