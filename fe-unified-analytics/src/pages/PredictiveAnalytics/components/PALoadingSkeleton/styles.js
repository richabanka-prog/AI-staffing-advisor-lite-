import styled, { keyframes } from "styled-components";

// Reuses the same shimmer color (#e8eaf6) and pulse cadence as the widget-card
// loader (components/common/WidgetLoader) so the header placeholders read as part
// of the same loading language.
const pulse = keyframes`
  0% { opacity: 0.5; }
  50% { opacity: 1; }
  100% { opacity: 0.5; }
`;

export const HeaderSkeletonRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
`;

export const HeaderTitleSkeleton = styled.div`
  width: 180px;
  height: 28px;
  border-radius: 6px;
  background-color: #e8eaf6;
  animation: ${pulse} 1.2s ease-in-out infinite;
`;

export const HeaderPillSkeleton = styled.div`
  width: 120px;
  height: 32px;
  border-radius: 16px;
  background-color: #e8eaf6;
  animation: ${pulse} 1.2s ease-in-out infinite;
`;
