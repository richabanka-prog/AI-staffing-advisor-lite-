import styled from "styled-components";

export const SummaryWidgetContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid #f3f4f6;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem 1rem;
  padding: 16px 24px;
  flex: 1;
`;

export const MetricCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const MetricTitle = styled.h4`
  color: #252f3f;
  font-size: 14px;
  font-weight: 500;
  line-height: 30px;
  white-space: nowrap;
`;

export const MetricValue = styled.h2`
  color: #252f3f;
  font-size: 18px;
  font-weight: 600;
  line-height: 30px;
  word-wrap: break-word;
`;

export const MetricChange = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;

  color: ${(props) => {
    switch (props.trendType) {
      case "positive":
        return "#059669";
      case "negative":
        return "#DC2626";
      case "positiveTime":
        return "#DC2626";
      case "negativeTime":
        return "#059669";
      default:
        return "#6B7280";
    }
  }};
`;
