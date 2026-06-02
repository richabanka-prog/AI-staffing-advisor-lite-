import styled from "styled-components";

export const ChipsRow = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

export const Chip = styled.button`
  border: 1px solid ${({ $active }) => ($active ? "#303F9F" : "#E2E8F0")};
  background: ${({ $active }) => ($active ? "#E8EAF6" : "#ffffff")};
  color: ${({ $active }) => ($active ? "#303F9F" : "#475569")};
  font-family: "San Francisco", sans-serif;
  font-size: 11px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  padding: 2px 10px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: ${({ $active }) => ($active ? "#E8EAF6" : "#f7fafc")};
  }
`;

export const Subtitle = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #475569;
`;

export const BarTrack = styled.div`
  display: flex;
  width: 100%;
  height: 12px;
  border-radius: 6px;
  overflow: hidden;
  background: #f1f5f9;
`;

export const BarSegment = styled.div`
  background: ${({ $color }) => $color};
  flex: ${({ $flex }) => $flex || 0};
  min-width: 8px;
  cursor: pointer;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.85;
  }
`;

export const TickStrip = styled.div`
  display: flex;
  width: 100%;
  height: 4px;
`;

export const Tick = styled.div`
  flex: ${({ $flex }) => $flex || 0};
  min-width: 8px;
  border-right: 1px dashed #cbd5e0;

  &:last-child {
    border-right: none;
  }
`;

export const BarLegend = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

export const LegendLabel = styled.span`
  font-family: "San Francisco", sans-serif;
  font-size: 11px;
  color: #64748b;
`;

export const RiskScoreRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px dashed #e2e8f0;
`;

export const RiskBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const RiskScoreLabel = styled.span`
  font-family: "San Francisco", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #475569;
  text-decoration: underline dotted #cbd5e0;
  text-underline-offset: 4px;
  cursor: default;
`;

export const RiskScoreValue = styled.span`
  font-family: "San Francisco", sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: #1a202c;
`;

// Status chip — only rendered in Recruiter view (showStatus prop). Mirrors the canonical
// BandwidthChip color palette from InsightsRecommendations/styles.js.
export const StatusBlock = styled.div`
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const StatusLabel = styled.span`
  font-family: "San Francisco", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #475569;
`;

const STATUS_BG = {
  Overloaded: "#FFEBEE",
  Underutilized: "#EFF3F8",
  Optimal: "#D1FAE5",
  Stretched: "#FFF3E0",
};

const STATUS_FG = {
  Overloaded: "#D32F2F",
  Underutilized: "#718096",
  Optimal: "#388E3C",
  Stretched: "#F57C00",
};

export const StatusChip = styled.span`
  display: inline-block;
  padding: 2px 6px;
  border-radius: 8px;
  text-transform: capitalize;
  background: ${({ $status }) => STATUS_BG[$status] || "#E2E8F0"};
  color: ${({ $status }) => STATUS_FG[$status] || "#388E3C"};
`;
