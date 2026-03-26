import styled from "styled-components";

export const LineChartWithBreakupWidgetContainer = styled.div`
  padding: 1rem 1.5rem;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1rem")};
  height: 100%;
  overflow: hidden;
`;
export const Header = styled.div`
  position: relative;
  display: flex;
  gap: 1rem;
  align-items: center;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  flex: 1;
  height: 100%;
`;
export const LabelText = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const ChartContainer = styled.div`
  height: 46%;
  border-radius: 0.5rem;
  border: 1px solid #edf2f7;
`;
export const ChartScoreContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-left: 2rem;
  padding-top: 1rem;
`;
export const ScoreText = styled.h3`
  color: #374151;
  font-weight: 700;
  font-size: 1.5rem;
`;
export const BreakupChartContainer = styled.div`
  padding: 1rem 0;
  height: 47%;
  overflow-y: scroll;
`;
