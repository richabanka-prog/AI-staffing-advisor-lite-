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

export const StatsRow = styled.div`
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
`;

export const StatBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StatLabel = styled.span`
  font-size: 11px;
  color: #718096;
  font-family: "SF Pro Text", sans-serif;
`;

export const StatValue = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  font-family: "SF Pro Text", sans-serif;
`;

export const ChartHolder = styled.div`
  flex: 1;
  min-height: 240px;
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

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: #475569;
  margin-top: 4px;
  flex-wrap: wrap;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const LegendDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color || "#cbd5e0"};
`;
