import styled from 'styled-components'

export const CompetitorBenefitsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1.5rem"};
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-right: 0.7rem;
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  overflow-y: auto;
`
export const Description = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #3D4759;
`
export const BenefitsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  height: 100%;
  overflow-y: auto;
`
export const BenefitItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  padding: 0.4rem 0.8rem;
  border-radius: 1.2rem;
  background-color: ${props => `${props.color}`};
`
export const BenefitText = styled.span`
  color: #3D4759;
  font-size: 0.8rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.2rem;
`
export const Count = styled.span`
  color: #718096;
  font-size: 0.8rem;
  font-weight: 400;
`
export const LegendsContainer = styled.div`
  display: flex;
  gap: 1rem;
`
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.8rem;
  font-weight: 400;
  color: #6B7280;
`
