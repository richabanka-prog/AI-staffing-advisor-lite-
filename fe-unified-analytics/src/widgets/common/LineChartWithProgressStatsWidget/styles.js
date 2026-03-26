import styled from "styled-components";

export const LineChartWithProgressStatsWidgetContainer = styled.div`
  padding: 1rem 1.5rem;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1rem")};
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  position: relative;
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: calc(100% - 1.2rem);
`;
export const LabelText = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const ChartContainer = styled.div`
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
export const ProgressBarContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1rem 1rem 0;
`;
