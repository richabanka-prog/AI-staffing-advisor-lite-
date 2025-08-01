import styled from "styled-components";

export const InsightsRecommendationsContainer = styled.div`
  background: #FFFFFF;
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
`;
export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const InfoText = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #4A5568;
`;
export const ViewAllContainer = styled.div`
  display: flex;
  align-items: center;
  color: #283593;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;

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
`
