import styled from "styled-components";

export const MetricsRow = styled.div`
  display: flex;
  gap: 16px;
  flex: 1;
  align-items: stretch;
`;

export const MetricColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const MetricHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

export const LabelText = styled.span`
  font-family: "San Francisco", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #475569;
  text-decoration: underline dotted #cbd5e0;
  text-underline-offset: 4px;
  cursor: default;
`;

export const ChartWrapper = styled.div`
  width: 90px;
  height: 36px;
  flex-shrink: 0;
  .highcharts-container {
    overflow: visible !important;
  }
`;

export const ValueBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
