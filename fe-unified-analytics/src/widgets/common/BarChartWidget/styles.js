import styled from "styled-components";

export const BarChartWidgetContainer = styled.div`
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
  height: 100%;
  flex: 1;
`;
export const ChartContainer = styled.div``;
export const LabelText = styled.p`
  color: #777777;
  font-size: 0.8rem;
  font-weight: 400;
`;
