import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

export const TabsContainer = styled.div`
  display: flex;
  gap: 32px;
  padding: 0 24px;
  border-bottom: 1px solid #e2e8f0;
`;

export const Tab = styled.button`
  font-size: 14px;
  line-height: 1.43;
  padding: 16px 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${(props) => (props.isActive ? "#303F9F" : "#3D4759")};
  font-weight: ${(props) => (props.isActive ? "600" : "400")};
  border-bottom: ${(props) => (props.isActive ? "2px solid #303F9F" : "none")};
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 0 24px;
`;

export const MetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricValue = styled.div`
  font-size: 20px;
  line-height: 1.4;
  color: #3d4759;
  font-weight: 600;
  display: flex;
  align-items: flex-end;
  gap: 10px;
`;

export const MetricLabel = styled.div`
  font-size: 14px;
  line-height: 1.43;
  color: #718096;
`;

export const ChartContainer = styled.div`
  width: 100%;
  height: 245px;
`;

export const Legend = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const LegendColor = styled.div`
  width: 16px;
  height: 8px;
  border-radius: 2px;
  background: ${(props) => props.color};
`;

export const LegendLabel = styled.span`
  font-size: 14px;
  line-height: 1.43;
  color: #718096;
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
