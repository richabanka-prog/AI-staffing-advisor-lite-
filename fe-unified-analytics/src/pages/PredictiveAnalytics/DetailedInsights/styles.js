import styled, { css } from "styled-components";

export const DetailedInsightsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem 2rem;
  background: #FFFFFF;
`
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 0.8rem;
  ${({ type }) => type === 'Critical' && css`background: #FFEBEE;`}
  ${({ type }) => type === 'Conversion drop' && css`background: #FFF3E0;`}
  ${({ type }) => type === 'Quick wins' && css`background: #E8F5E9;`}
`
export const TitleSubtitle = styled.div`
  display: flex;
  flex-direction: column;
`
export const Title = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  color: #3D4759;
`
export const Subtitle = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #3D4759;
`
export const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid #E2E8F0;
`;

export const Tab = styled.button`
  font-size: 14px;
  padding: 0.5rem 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${props => props.isActive ? '#303F9F' : '#3D4759'};
  font-weight: ${props => props.isActive ? '600' : '400'};
  border-bottom: ${props => props.isActive ? '2px solid #303F9F' : 'none'};
`;