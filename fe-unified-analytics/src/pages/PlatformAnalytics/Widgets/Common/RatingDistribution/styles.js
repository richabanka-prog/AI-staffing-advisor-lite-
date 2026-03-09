import styled from "styled-components";

export const WidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0.8rem 1rem 1rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;

export const Header = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
  justify-content: center;
  flex: 1;
  padding: 0.5rem 0;
`;

export const AverageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
`;

export const AverageValue = styled.div`
  color: #5d6ee5;
  font-size: 48px;
  font-weight: 700;
  line-height: 1;
  display: flex;
  align-items: baseline;
  gap: 4px;
`;

export const AverageMax = styled.span`
  color: #9ca3af;
  font-size: 18px;
  font-weight: 600;
`;

export const AverageSubtext = styled.div`
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
`;

export const DistributionRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 18px;
  width: 100%;
  flex-wrap: wrap;
`;

export const DistributionItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
`;

export const DistributionLabel = styled.div`
  color: #9ca3af;
  font-size: 12px;
  font-weight: 600;
`;

export const BarContainer = styled.div`
  width: 46px;
  height: 10px;
  border-radius: 6px;
  background: #e5e7eb;
  overflow: hidden;
`;

export const BarFill = styled.div`
  height: 100%;
  border-radius: 6px;
  transition: width 0.2s ease;
`;

export const DistributionPercent = styled.div`
  color: #6b7280;
  font-size: 12px;
  font-weight: 600;
`;
