import styled from "styled-components";

export const WrapperContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  border: 1px solid #e2e8f0;
`;

export const HeaderSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
  width: 100%;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
`;

export const HeaderTitle = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

export const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

export const HeaderRight = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const WorkforcePlannerLink = styled.button`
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

export const Subtitle = styled.div`
  font-size: 13px;
  color: #64748b;
  padding: 8px 24px 0;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 16px 24px 0;
  gap: 12px;
`;

export const StatsContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`;

export const Stats = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 1rem;
  flex: 1 1 0%;
  gap: 4px;
  border-right: 1px solid #cbd5e0;
  text-align: left;
  min-width: 0;

  &:first-child {
    padding-left: 0;
  }
  &:last-child {
    border-right: none;
  }
`;

export const StatTitle = styled.span`
  font-size: 13px;
  font-weight: 400;
  color: #718096;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const ValueContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const Value = styled.span`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
`;

export const DropContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const Drop = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #d32f2f;
`;

export const ChartContainer = styled.div`
  width: 100%;
  height: 280px;
  overflow: hidden;
`;

export const LegendRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 24px 16px;
`;

export const LegendItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #475569;
`;

export const LegendSwatch = styled.span`
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background: ${({ $color }) => $color || "#525DC2"};
`;
