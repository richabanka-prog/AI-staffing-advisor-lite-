import styled from "styled-components";

export const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: "San Francisco", sans-serif;
`;

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 16px 24px;
  gap: 16px;
`;

export const HeaderLeft = styled.div`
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

export const TableScroll = styled.div`
  flex: 1;
  overflow: auto;
  padding: 0 24px;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
`;

export const Thead = styled.thead``;

export const Tbody = styled.tbody``;

export const Th = styled.th`
  text-align: left;
  padding: 12px 8px;
  /* body2Regular: 14px / 400 */
  font-size: 14px;
  font-weight: 400;
  color: #718096;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  cursor: ${({ $sortable }) => ($sortable ? "pointer" : "default")};
  user-select: none;
  white-space: nowrap;
  ${({ $isActions }) => $isActions && "min-width: 220px;"}

  & > span {
    margin-right: 4px;
  }
`;

export const Tr = styled.tr`
  &:hover {
    background-color: #fafafa;
  }
`;

export const Td = styled.td`
  padding: 14px 8px;
  font-size: 14px;
  color: #1a202c;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
`;

export const RecruiterCell = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #1a202c;
`;

export const ActionsCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const INSIGHTS_GRADIENT =
  "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)";

export const InsightsChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  cursor: pointer;
  font-family: inherit;

  &:hover {
    background: #f5f3ff;
  }
`;

export const GradientText = styled.span`
  font-size: 13px;
  font-weight: 600;
  background: ${INSIGHTS_GRADIENT};
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
`;

export const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 6px;
  border: none;
  background: #f4f5fb;
  cursor: pointer;
  color: #303f9f;

  &:hover {
    background: #e6e9f7;
  }
`;

export const RepeatBadge = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  height: 28px;
  border-radius: 6px;
  border: none;
  background: #f4f5fb;
  cursor: ${({ $disabled }) => ($disabled ? "default" : "pointer")};
  font-family: inherit;

  &:hover {
    background: ${({ $disabled }) => ($disabled ? "#f4f5fb" : "#e6e9f7")};
  }
`;

export const RepeatCount = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ $disabled }) => ($disabled ? "#c5cae9" : "#303f9f")};
`;

// Bandwidth chip — colors mirror InsightsRecommendations/styles.js BandwidthChip so all
// bandwidth-status pills across the product render identically.
const BANDWIDTH_BG = {
  Overloaded: "#FFEBEE",
  Underutilized: "#EFF3F8",
  Optimal: "#D1FAE5",
  Stretched: "#FFF3E0",
};

const BANDWIDTH_FG = {
  Overloaded: "#D32F2F",
  Underutilized: "#718096",
  Optimal: "#388E3C",
  Stretched: "#F57C00",
};

export const BandwidthBadge = styled.span`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 8px;
  text-transform: capitalize;
  background: ${({ $status }) => BANDWIDTH_BG[$status] || "#E2E8F0"};
  color: ${({ $status }) => BANDWIDTH_FG[$status] || "#388E3C"};
`;

export const RiskyValue = styled.span`
  font-weight: 500;
  color: ${({ $risky }) => ($risky ? "#dc2626" : "#1a202c")};
`;

export const PaginationBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  padding: 12px 24px;
  border-top: 1px solid #e2e8f0;
  font-size: 13px;
  color: #475569;
`;

export const PaginationLeft = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const PageSizeSelect = styled.select`
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 4px 8px;
  font-family: inherit;
  font-size: 13px;
  color: #1a202c;
  background: #ffffff;
  cursor: pointer;
`;

export const PageInfo = styled.div`
  color: #475569;
`;

export const PageButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  cursor: pointer;
  color: #475569;

  &:hover:not(:disabled) {
    background: #eef2ff;
    color: #303f9f;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  color: #64748b;
  font-size: 14px;
`;
