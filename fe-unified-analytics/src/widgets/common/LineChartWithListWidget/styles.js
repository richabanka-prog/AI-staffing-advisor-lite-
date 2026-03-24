import styled from "styled-components";

export const LineChartWithListWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  padding: 0.75rem 1.5rem;
  background: #ffffff;
  border-radius: 0.5rem;
  flex: 1;
  height: 100%;
  justify-content: space-between;
`;
export const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
`;
export const Body = styled.div`
  flex: 1;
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
export const LabelText = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;

// Add these to your existing styles
export const ListContainer = styled.div`
  margin-top: 20px;
`;

export const ListItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
`;

export const ListLabel = styled.span`
  font-size: 14px;
  color: #718096;
  font-weight: 500;
  flex: 1;
`;

export const ListValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #3d4759;
`;
