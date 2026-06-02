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
  gap: 6px;
  min-width: 0;
`;

export const MetricHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const MetricIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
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
  white-space: nowrap;
`;

// Override the hardcoded fill of TA Lead's SVG icons so we can recolor them per metric.
export const ColoredIconWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;

  svg path {
    fill: ${({ $color }) => $color} !important;
  }
`;
