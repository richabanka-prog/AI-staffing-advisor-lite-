import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

export const MetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 33px;
`;

export const MetricHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricLabel = styled.div`
  font-weight: 500;
  font-size: 12px;
  line-height: 1.5;
  color: #3d4759;
`;

export const MetricValue = styled.div`
  font-weight: 600;
  font-size: 18px;
  line-height: 1.56;
  color: #3d4759;
`;

export const ChangeIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 1.2;
  color: #6b7280;
`;

export const ChartContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const Legend = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 16px;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8.65px;
`;

export const LegendColor = styled.div`
  width: 16px;
  height: 8px;
  border-radius: 2px;
  background-color: ${(props) => props.color};
`;

export const LegendText = styled.span`
  font-size: 14px;
  line-height: 1.43;
  color: #718096;
  text-transform: capitalize;
`;

export const InsightBox = styled.div`
  background: rgba(228, 232, 255, 0.43);
  border: 1.5px solid #b9a9f7;
  border-radius: 8px;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
`;

export const InsightText = styled.p`
  font-weight: 500;
  font-size: 14px;
  line-height: 1.43;
  color: #6b7280;
  margin: 0;
`;
