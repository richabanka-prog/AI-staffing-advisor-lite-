import styled from "styled-components";

export const InsightWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  background: #ffffff;
  overflow: visible;
  height: 100%;
  flex: 1;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-radius: 16px;
  border: 1.5px solid rgb(185, 169, 247);
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow: visible;
`;

export const InsightCard = styled.div`
  background: #fff;
  position: relative;
  overflow: visible;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: flex-start;
  margin-bottom: 0.25rem;
`;

export const MainPerformanceMetric = styled.div`
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

export const MainDescription = styled.div`
  color: #3d4759;
  font-size: 16px;
  font-weight: 600;
  line-height: 20px;
  word-wrap: break-word;
  width: 225px;
`;

export const Separator = styled.div`
  width: 100%;
  height: 1px;
  background: #e2e8f0;
`;

export const MainPercentage = styled.div`
  color: #3d4759;
  font-size: 24px;
  font-weight: 700;
`;

export const MetricsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const MetricItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const MetricDescription = styled.div`
  color: #3d4759;
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
  word-wrap: break-word;
`;

export const MetricValue = styled.div`
  color: #3d4759;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  word-wrap: break-word;
`;

export const InsightDescription = styled.div`
  color: #6a7185;
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
  word-wrap: break-word;
  margin-bottom: 0.5rem;
  margin-top: auto;
`;

export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
`;
