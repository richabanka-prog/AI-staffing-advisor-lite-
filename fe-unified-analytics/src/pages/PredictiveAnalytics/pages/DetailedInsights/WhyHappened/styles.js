import styled from "styled-components";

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
  flex: 1;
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
  background: #ffffff;
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;

  &:hover {
    border-color: ${({ $isSelected }) => ($isSelected ? "#303F9F" : "#CBD5E0")};
  }
`;

export const WhyCardRecSection = styled.div`
  border-top: 1px dashed #e2e8f0;
  padding-top: 8px;
  margin-top: 4px;
  background: linear-gradient(
    115.64deg,
    rgba(25, 118, 210, 0.05) -35.94%,
    rgba(40, 53, 147, 0.05) 30.57%,
    rgba(236, 64, 122, 0.05) 168.42%
  );
  border-radius: 0 0 8px 8px;
  margin: 4px -16px -12px -16px;
  padding: 8px 16px 12px 16px;
`;

export const WhyCardRecLink = styled.div`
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
  width: 710px;
  min-width: 710px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  max-height: 600px;
  border-left: 1px solid #e2e8f0;
  padding-left: 24px;
`;

export const RightPanelTopSection = styled.div`
  background: #f7fafc;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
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
`;

export const SwitchAllRecsLink = styled.div`
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 4px 12px;
  color: #303f9f;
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

// ── Stats row ──
export const StatsRow = styled.div`
  display: flex;
  gap: 0;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 8px;
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  flex: 1;
  border-right: 1px solid #e2e8f0;

  &:last-child {
    border-right: none;
  }
`;

export const StatLabel = styled.div`
  font-size: 12px;
  font-weight: 400;
  color: #718096;
`;

export const StatValue = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
`;

export const StatSubtext = styled.div`
  font-size: 11px;
  font-weight: 400;
  color: #a0aec0;
`;

// ── Recommendation cards within right panel ──
export const RecommendationCardOuter = styled.div`
  border-radius: 8px;
  padding: 1px;
  background: linear-gradient(115.64deg, #1976d2 -35.94%, #283593 30.57%, #ec407a 168.42%);
`;

export const RecommendationCardNew = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border-radius: 7px;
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
