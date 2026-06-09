import styled from "styled-components";

export const WidgetContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: ${({ $isEmpty }) => ($isEmpty ? "0" : "1rem")};
  flex: 1;
  width: 100%;
  height: 100%;
  font-family: "San Francisco", sans-serif;
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;
  flex-wrap: wrap;
  min-width: 0;
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
`;

export const TitleRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  line-height: 1.4;
`;

export const Subtitle = styled.div`
  font-size: 12px;
  color: #64748b;
  line-height: 1.4;
`;

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const AnalyticsLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #303f9f;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  white-space: nowrap;
  padding: 4px 6px;
  border-radius: 4px;

  &:hover {
    background: #eef2ff;
  }
`;

export const ChartContainer = styled.div`
  width: 100%;
  max-height: 400px;
  overflow-y: auto;
`;

// Static value/percent scale pinned below the scrolling chart so the axis is always
// visible (the chart's own axis would only show after scrolling to the bottom). Left
// padding matches the chart's category-label gutter so ticks align with the plot area.
export const AxisStrip = styled.div`
  display: flex;
  justify-content: space-between;
  padding-left: ${({ $gutter }) => $gutter || 120}px;
  padding-right: 8px;
  margin-top: 2px;
`;

export const AxisTick = styled.span`
  font-family: "San Francisco", sans-serif;
  font-size: 11px;
  color: #718096;
`;

export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: start;
  gap: 8px;
  padding-top: 4px;
`;

// Risk legend: label text + 5 discrete indigo swatches (light → dark) instead of a single
// gradient bar, matching the Figma reference.
export const LegendLabel = styled.span`
  color: #1a202c;
  font-size: 12px;
  font-weight: 500;
`;

export const LegendSwatches = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 2px;
`;

export const LegendSwatch = styled.span`
  width: 28px;
  height: 12px;
  border-radius: 2px;
  background: ${({ $color }) => $color};
`;
