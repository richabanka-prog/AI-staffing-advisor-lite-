import styled from 'styled-components';

export const SummaryContainer = styled.div`
  background: #fff;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  overflow: hidden;
`;

export const TopRow = styled.div`
  display: flex;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  align-items: center;
`;

export const TopCol = styled.div`
  flex: 1;
  display: flex;
  gap: 1rem;
  padding: 1rem;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

export const TopLabel = styled.div`
  color: #718096;
  font-size: 16px;
  font-weight: 400;
`;

export const TopValue = styled.div`
  color: #1A202C;
  font-size: 14px;
  font-weight: 400;
`;

export const Section = styled.div`
  padding: 1rem;
  background: #F7FAFC;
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
  color: #3D4759;
`;

export const SectionText = styled.div`
  font-size: 14px;
  color: #3D4759;
  font-weight: 400;
`;

export const List = styled.ol`
  color: #3D4759;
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
  color: #3D4759;
`;

export const RecommendationCard = styled.div`
  border: 1.5px solid #B5D0FF;
  border-radius: 10px;
  padding: 1rem;
  background: #FCFCFF;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  box-shadow: 0 1px 2px rgba(16, 30, 54, 0.04);
`;

export const RecommendationIcon = styled.div`
  font-size: 20px;
  color: #6E78D9;
  margin-top: 2px;
`;

export const RecommendationContent = styled.div`
  display: flex;
  flex-direction: column;
`;

export const RecommendationTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #3D4759;
`;

export const RecommendationText = styled.div`
  font-size: 14px;
  color: #3D4759;
  font-weight: 400;
`;