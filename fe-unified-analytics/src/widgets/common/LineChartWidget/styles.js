import styled from "styled-components";

export const LineChartWidgetContainer = styled.div`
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
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
`;
export const ChartContainer = styled.div``;

export const ChartScoreContainer = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 10;
`;

export const ScoreText = styled.div`
  font-size: 24px;
  font-weight: 600;
  color: #333;
`;

export const LabelText = styled.div`
  font-size: 12px;
  color: #666;
  margin-top: 4px;
`;

export const BottomStatsContainer = styled.div`
  padding-top: 16px;
  border-radius: 8px;
  border: 1px solid #e8f5e9;
  background: rgba(232, 245, 233, 0.3);
  display: flex;
  padding: 8px 12px;
  align-items: center;
  width: 100%;
`;

export const StatItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const StatLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #666;
`;

export const StatValue = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #333;
`;

export const TotalStatContainer = styled.div`
  margin-bottom: 20px;
`;

export const TotalValue = styled.div`
  color: #512da8;
  font-size: 32px;
  font-weight: 500;
  line-height: 40px;
`;

export const TotalLabel = styled.div`
  color: #161e2e;
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  margin-top: 5px;
`;

export const TotalDiff = styled.div`
  color: #6b7280;
  font-size: 12px;
  font-weight: 400;
  line-height: normal;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 12px;
`;

// create a green colour cirle icon looking like live icon
export const LiveIcon = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #388E3C;
`;

export const FiltersContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;