import styled from "styled-components";

export const RecommendedActionsContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 16px 0;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow: hidden;
`;

export const HeaderSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 24px;
  flex-shrink: 0;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
`;

export const HeaderTitle = styled.span`
  flex: 1 0 0;
  color: #1a202c;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  min-width: 1px;
`;

export const AnalyticsLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #303f9f;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  padding: 0;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    opacity: 0.8;
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  color: #3d4759;
  font-size: 12px;
  font-weight: 400;
  line-height: 20px;
  white-space: nowrap;
`;

export const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 0 24px;
  flex: 1 0 0;
  overflow-y: auto;
  min-height: 0;

  scrollbar-width: thin;
  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

export const ActionCard = styled.div`
  background: #ffffff;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 100%;
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
`;

export const CardTitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const CardTitle = styled.p`
  margin: 0;
  color: #303f9f;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  min-width: 0;
`;

export const CardSubtitle = styled.div`
  margin: 0;
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
`;

export const TooltipShell = styled.span`
  display: inline-flex;
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;

  > span {
    display: flex;
    flex: 0 1 auto;
    min-width: 0;
    max-width: inherit;
  }
`;

export const JobMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;

  ${TooltipShell} {
    min-width: 0;
    overflow: hidden;
  }

  ${TooltipShell}:first-child {
    flex: 0 1 auto;
    max-width: 400px;
  }

  ${TooltipShell}:last-child {
    flex: 0 1 auto;
    max-width: 140px;
  }

  ${TooltipShell} > span {
    min-width: 0;
    max-width: inherit;
    display: flex;
  }
`;

export const MetaText = styled.span`
  display: block;
  flex: 0 1 auto;
  max-width: ${(props) => props.$maxWidth || "auto"};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: auto;
`;

export const MetaSeparator = styled.span`
  color: #718096;
  flex-shrink: 0;
`;

export const MetricsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
`;

export const MetricItem = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  width: ${(props) => props.$width || "190px"};
  overflow: hidden;
`;

export const MetricLabel = styled.span`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex-shrink: 0;
`;

export const MetricValue = styled.span`
  color: #1a202c;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
`;

export const CardFooter = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0;
  padding: 12px;
  border-radius: 0;
  overflow: hidden;
`;

export const GradientOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: hard-light;
  background: linear-gradient(
    116deg,
    rgba(25, 118, 210, 0.05) -35.94%,
    rgba(40, 53, 147, 0.05) 30.57%,
    rgba(236, 64, 122, 0.05) 168.42%
  );
`;

export const FooterContent = styled.div`
  position: relative;
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-width: 0;
`;

export const ImpactLeft = styled.div`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 4px;
  min-width: 0;
`;

export const ImpactIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  flex-shrink: 0;
  transform: scaleY(-1);
`;

export const ImpactText = styled.p`
  margin: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1 1 auto;
  min-width: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #1a202c;
  white-space: nowrap;

  ${TooltipShell} {
    flex: 0 1 435px;
    min-width: 0;
    max-width: 435px;
    overflow: hidden;
  }

  ${TooltipShell} > span {
    min-width: 0;
    width: 100%;
    display: flex;
  }
`;

export const ImpactHighlight = styled.span`
  color: #303f9f;
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  flex-shrink: 0;
`;

export const ImpactDescription = styled.span`
  display: block;
  max-width: min(435px, 100%);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #1a202c;
  font-size: 14px;
  line-height: 20px;
  vertical-align: bottom;
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 16px;
  background: #303f9f;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  line-height: 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    background: #283593;
  }
`;
