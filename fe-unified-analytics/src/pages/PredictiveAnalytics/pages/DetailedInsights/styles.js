import styled, { css } from "styled-components";

export const DetailedInsightsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  /* height: 100%; */
  overflow: auto;
  padding-bottom: 1rem;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  /* flex: 1; */
  height: 100%;
  overflow: auto;
`;
export const BackContainer = styled.div`
  display: flex;
  align-items: center;
  align-self: baseline;
  gap: 0.5rem;
  cursor: pointer;
`;
export const BackText = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #303f9f;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 0.8rem;
  background: ${({ bgColor }) => bgColor};
`;
export const TitleSubtitle = styled.div`
  display: flex;
  flex-direction: column;
`;
export const Title = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #3d4759;
`;
export const Subtitle = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
`;

export const TopRow = styled.div`
  background: #fff;
  display: flex;
  gap: 32px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  align-items: center;
  padding: 24px;
  padding-right: 32px;
`;

export const TopCol = styled.div`
  flex: 1;
  display: flex;
  align-items: flex-start;
  gap: 8px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const TopDivider = styled.span`
  width: 1px;
  height: 72px;
  background: #e2e8f0;
  flex-shrink: 0;
`;

export const TopLabel = styled.div`
  color: #718096;
  font-size: 16px;
  font-weight: 400;
`;

export const TopValue = styled.div`
  color: #1a202c;
  font-size: 14px;
  font-weight: 400;
`;

export const Section = styled.div`
  background: #fff;
  padding: 1rem;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SectionContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const SectionTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3d4759;
`;

export const SectionText = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-weight: 400;
`;

export const List = styled.ol`
  color: #3d4759;
  font-size: 14px;
  font-weight: 400;
  list-style: disc;
  padding-left: 1.5rem;
`;

export const RecommendationsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const RecommendationsTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

export const RecommendationCard = styled.div`
  border: 1.5px solid #b5d0ff;
  border-radius: 10px;
  padding: 1rem;
  background: #fcfcff;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
`;

export const RecommendationIcon = styled.div`
  font-size: 20px;
  color: #6e78d9;
  margin-top: 2px;
`;

export const RecommendationContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const RecommendationTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3d4759;
`;

export const RecommendationText = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-weight: 400;
`;
export const ImmediateFix = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
  border: 1px solid #CBD5E0;
  border-radius: 8px;
  padding: 4px 8px;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  min-height: 40vh;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
`;
