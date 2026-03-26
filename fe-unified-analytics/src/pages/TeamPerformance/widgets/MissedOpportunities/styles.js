import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 32px;
  height: 100%;
`;

export const MetricsContainer = styled.div`
  display: flex;
  gap: 39px;
`;

export const MetricGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricValue = styled.div`
  font-weight: 600;
  font-size: 18px;
  line-height: 1.56;
  color: #252f3f;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const MetricLabel = styled.div`
  font-weight: 400;
  font-size: 14px;
  line-height: 1.43;
  color: #374151;
`;

export const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  justify-content: space-around;
  flex: 1;
`;

export const InfoBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 4px 0;
  color: #6b7280;
  font-size: 14px;
  font-weight: 400;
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
