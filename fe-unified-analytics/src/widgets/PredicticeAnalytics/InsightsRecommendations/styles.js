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
export const CardTag = styled.div`
  display: inline-block;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ bgColor }) => bgColor};
  color: ${({ color }) => color};
  white-space: nowrap;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`
export const Card = styled.div`
  background: #FFFFFF;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #E2E8F0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  /* min-width: 300px; */
  cursor: pointer;

  &:hover {
    border: 1.5px solid #E2E8F0;
    transform: scale(1.01);
    box-shadow: 0 5px 10px rgba(16, 30, 54, 0.04);
  }
`
export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const CardTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #3D4759;
`;
export const CardDescription = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #3D4759;
`
export const LabelsContainer = styled.div`
  display: flex;
  gap: 1rem;
`
export const Label = styled.div`
  display: flex;
  align-items: center;
  padding: 4px 8px;
  border-radius: 4px;
  gap: 0.5rem;
  background: #E7E8F785;
  border: 1px solid #E8EAF6;
`;
export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`
export const Action = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`