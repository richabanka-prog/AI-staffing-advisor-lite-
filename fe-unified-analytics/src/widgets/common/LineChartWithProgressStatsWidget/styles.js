import styled from "styled-components";

export const LineChartWithProgressStatsWidgetContainer = styled.div`
  padding: 0.8rem 1rem;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  overflow: hidden;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
`;
export const LabelText = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const ChartContainer = styled.div`
  height: 40%;
  border-radius: 0.5rem;
  border: 1px solid #EDF2F7;
`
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
`
export const ProgressBarContainer = styled.div`
  padding: 1rem 1rem 1rem 0;
  height: 50%;
  overflow-y: scroll;
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
