import styled, { css } from "styled-components";

// ── Main container: side-by-side layout ──
export const WhyHappenedContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 24px;
  padding: 24px;
  background-color: #ffffff;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  min-height: 400px;
`;

// ── Left panel: Why it happened cards ──
export const LeftPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 280px;
  max-width: 320px;
  overflow-y: auto;
  max-height: 600px;
`;

export const LeftPanelHeader = styled.div`
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: #1a202c;
`;

export const WhyCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid ${({ $isSelected }) => ($isSelected ? "#303F9F" : "#E2E8F0")};
  background: ${({ $isSelected }) => ($isSelected ? "#F5F5FF" : "#FFFFFF")};
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;

  &:hover {
    border-color: ${({ $isSelected }) => ($isSelected ? "#303F9F" : "#CBD5E0")};
  }
`;

export const WhyCardFocusArea = styled.div`
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: #718096;
`;

export const WhyCardText = styled.div`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  color: #3d4759;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const WhyCardRecLink = styled.div`
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: #303f9f;
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
`;

export const SelectedIndicator = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #303f9f;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 12px;
`;

// ── Right panel: Analysis & Recommendations ──
export const RightPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  max-height: 600px;
`;

export const RightPanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const RightPanelTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: #1a202c;
`;

export const SwitchAllRecsLink = styled.div`
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  color: #303f9f;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`;

export const ShowingDetailsText = styled.div`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  color: #303f9f;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

// ── Plot container ──
export const PlotContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

// ── Chart legends ──
export const LegendsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
  padding-top: 8px;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const LegendBullet = styled.div`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${(props) => props.color};
  opacity: 0.7;
`;

export const LegendDash = styled.div`
  width: 20px;
  height: 2px;
  background: repeating-linear-gradient(
    to right,
    ${(props) => props.color},
    ${(props) => props.color} 4px,
    transparent 4px,
    transparent 6px
  );
`;

export const LegendLabel = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #718096;
`;

// ── Stats row (for pie chart) ──
export const StatsRow = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 8px;
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 12px;
  background: #f7fafc;
  border-radius: 6px;
`;

export const StatLabel = styled.div`
  font-size: 12px;
  font-weight: 400;
  color: #718096;
`;

export const StatValue = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1a202c;
`;

// ── Recommendation cards within right panel ──
export const RecommendationCardNew = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #fcfcff;
`;

export const RecCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const RecCardTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: #1a202c;
`;

export const RecCardDescription = styled.div`
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  color: #3d4759;
`;
