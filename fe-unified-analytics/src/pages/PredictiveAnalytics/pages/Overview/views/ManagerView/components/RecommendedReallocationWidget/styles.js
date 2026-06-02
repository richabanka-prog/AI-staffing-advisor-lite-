import styled from "styled-components";

const GRADIENT = "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)";

export const WidgetContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid #e2e8f0;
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

export const RecommendationsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  min-height: 0;
  padding: 0 24px 24px;
`;

export const RecommendationCard = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const RecruiterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

export const RecruiterName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
`;

export const RecruiterHelper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #64748b;
  font-weight: 400;

  svg {
    color: #64748b;
  }
`;

export const RecipientPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const RecipientPill = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #f7fafc;
  white-space: nowrap;
`;

export const OverflowPill = styled.div`
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #f7fafc;
`;

// Predicted Impact card — gradient 1px stroke around a pale indigo body.
export const PredictedImpactBox = styled.div`
  position: relative;
  border-radius: 8px;
  padding: 1px;
  background: ${GRADIENT};
`;

export const PredictedImpactInner = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: rgb(247, 250, 252);
  border-radius: 7px;
`;

export const ImpactIconWrap = styled.div`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const ImpactTextBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const ImpactActionLine = styled.div`
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
`;

export const ImpactActionEmphasis = styled.span`
  font-weight: 600;
  color: #1a202c;
`;

export const ImpactPredictedLine = styled.div`
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
`;

export const ImpactPredictedLabel = styled.span`
  font-weight: 600;
  color: #1a202c;
`;

export const ImpactPredictedNumber = styled.span`
  font-weight: 600;
  color: #303f9f;
`;

export const AffectedOrdersSummary = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: #303f9f;
  align-self: flex-start;

  & strong {
    font-weight: 700;
  }
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #94a3b8;
  text-align: center;
`;
