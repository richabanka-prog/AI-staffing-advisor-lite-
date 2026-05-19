import styled from "styled-components";

export const TopBar = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`;

export const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: ${({ $count }) => `repeat(${$count || 1}, 1fr)`};
  gap: 8px;
  align-items: stretch;
`;

export const StatCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 8px;
  min-width: 0;
`;

export const StageTitle = styled.div`
  font-family: "SF Pro Text", sans-serif;
  font-size: 12px;
  color: #475569;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PairRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: ${({ $color }) => $color || "#cbd5e0"};
  flex-shrink: 0;
`;

export const PairValue = styled.span`
  font-family: "SF Pro Text", sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: ${({ $muted }) => ($muted ? "#475569" : "#1a202c")};
`;

export const PairDrop = styled.span`
  font-family: "SF Pro Text", sans-serif;
  font-size: 11px;
  color: #94a3b8;
`;

export const ChartHolder = styled.div`
  flex: 1;
  min-height: 240px;
  margin-top: 4px;
`;

export const ToggleLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #475569;
  cursor: pointer;
  flex-shrink: 0;
`;

export const Toggle = styled.input`
  cursor: pointer;
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: #475569;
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
  min-height: 140px;
`;
