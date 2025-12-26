import styled from "styled-components";

export const LineChartWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1rem"};
  padding: 1rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: space-between;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const Body = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
`
export const ChartContainer = styled.div`
  width: 100%;
`;
