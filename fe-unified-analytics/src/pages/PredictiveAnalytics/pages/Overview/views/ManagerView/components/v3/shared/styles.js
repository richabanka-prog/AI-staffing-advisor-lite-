import styled from "styled-components";

export const V3_CARD_WIDTH = 480;
export const V3_CARD_GAP = 16;

export const CardContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: ${({ $width }) => `${$width || V3_CARD_WIDTH}px`};
  flex-shrink: 0;
  box-sizing: border-box;
  height: 100%;
  min-height: 168px;
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CardTitle = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
  line-height: 1.5;
`;

export const ChevronButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  color: #303f9f;
  border-radius: 4px;

  &:hover {
    background: #eef2ff;
  }

  svg {
    font-size: 20px;
  }
`;

export const UnderlineLabel = styled.span`
  font-family: "San Francisco", sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #718096;
  text-decoration: underline dotted #cbd5e0;
  text-underline-offset: 4px;
  cursor: default;
`;

export const MetricValue = styled.div`
  font-family: "San Francisco", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: #1a202c;
  line-height: 1.2;
`;

export const ChangeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: "San Francisco", sans-serif;
  font-size: 12px;
  color: ${({ $direction }) =>
    $direction === "good" ? "#16a34a" : $direction === "bad" ? "#dc2626" : "#718096"};
`;

export const ChangeIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  line-height: 1;
`;

export const EmptyState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #718096;
  font-size: 13px;
  min-height: 96px;
`;

// --- Header-bar layout variant: title bar 24px x 12px with bottom border, body 20px all sides.
// Used by PerformanceOverviewV3 and TimeProbabilityV3. OrdersOverviewV3 still uses the
// flat CardContainer above.

export const CardContainerBar = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  width: ${({ $width }) => `${$width || V3_CARD_WIDTH}px`};
  flex-shrink: 0;
  box-sizing: border-box;
  height: 100%;
  min-height: 168px;
  overflow: hidden;
`;

export const CardHeaderBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  border-bottom: 1px solid #e2e8f0;
`;

export const CardBody = styled.div`
  display: flex;
  flex: 1;
  padding: 20px;
  box-sizing: border-box;
`;

export const SectionDivider = styled.div`
  width: 1px;
  align-self: stretch;
  background: #e2e8f0;
  flex-shrink: 0;
`;
