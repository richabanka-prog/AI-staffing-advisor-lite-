import styled from "styled-components";

export const StatWithColumnChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: center;
  padding: 1rem;
`;
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  justify-content: center;
`;
export const StatValue = styled.h2`
  font-size: 2rem;
  font-weight: 500;
  color: #512da8;
`;
export const StatLabel = styled.p`
  font-size: 0.8rem;
  font-weight: 500;
  color: #161e2e;
  text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  }
`;
export const StatDescriptionContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;
export const StatDescriptionText = styled.p`
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const ChartContainer = styled.div``;
