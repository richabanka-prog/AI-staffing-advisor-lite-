import styled from "styled-components";

export const JobHealthDistributionContainer = styled.div`
  background: #ffffff;
  /* border: 1px solid #E2E8F0; */
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1rem")};
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  justify-content: center;
`;
export const ChartContainer = styled.div``;
export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: start;
  gap: 8px;
`;

// Risk legend: label text + 5 discrete indigo swatches (light → dark) instead of a single
// gradient bar (mirrors the Order Performance Breakdown legend).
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

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  margin-left: auto;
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
