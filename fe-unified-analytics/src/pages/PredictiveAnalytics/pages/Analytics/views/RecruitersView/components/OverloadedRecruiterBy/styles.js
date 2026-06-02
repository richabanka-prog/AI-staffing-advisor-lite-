import styled from "styled-components";

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Dropdown = styled.select`
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  padding: 4px 28px 4px 10px;
  font-size: 12px;
  font-family: "SF Pro Text", sans-serif;
  color: #1a202c;
  background: #ffffff;
  cursor: pointer;
`;

export const Subtitle = styled.div`
  font-family: "SF Pro Text", sans-serif;
  font-size: 12px;
  color: #718096;
`;

export const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  padding: 4px 10px;
  background: #ffffff;
  min-width: 220px;
`;

export const SearchInput = styled.input`
  border: none;
  outline: none;
  font-size: 12px;
  font-family: "SF Pro Text", sans-serif;
  color: #1a202c;
  background: transparent;
  flex: 1;

  ::placeholder {
    color: #94a3b8;
  }
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: #475569;
  margin-top: 4px;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const LegendDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background: ${({ $color }) => $color || "#cbd5e0"};
`;

export const EmptyMsg = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94a3b8;
  font-size: 13px;
  min-height: 200px;
`;

export const ChartHolder = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
`;

// Static percent scale pinned below the scrolling chart so the 0%–100% axis is
// always visible (the chart's own axis would only show after scrolling to the
// bottom). Left padding matches the chart's category-label gutter so ticks align
// with the plot area.
export const AxisStrip = styled.div`
  display: flex;
  justify-content: space-between;
  padding-left: ${({ $gutter }) => $gutter || 120}px;
  padding-right: 8px;
  margin-top: 2px;
`;

export const AxisTick = styled.span`
  font-family: "SF Pro Text", sans-serif;
  font-size: 11px;
  color: #94a3b8;
`;

// Local override of SectionCard for this widget: cap card height and let
// only the chart area scroll (header + legend stay pinned).
export const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 472px;
  min-height: 320px;
  overflow: hidden;
`;
