import styled from "styled-components";

export const InsightsRecommendationsContainer = styled.div`
  background: #ffffff;
  padding: 16px 24px;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border: 1.5px solid rgb(185, 169, 247);
  height: 100%;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;
export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const InfoText = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #4a5568;
  white-space: nowrap;
`;
export const ViewAllContainer = styled.div`
  display: flex;
  align-items: center;
  color: #283593;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    transform: scale(1.05);
  }

  img {
    margin-left: 0.2rem;
  }
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow-y: auto;
`;
