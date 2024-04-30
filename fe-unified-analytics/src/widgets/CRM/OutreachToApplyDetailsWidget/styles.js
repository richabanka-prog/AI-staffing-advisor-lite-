import styled from "styled-components";

export const OutreachToApplyDetailsWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 0.5rem;
  flex: 1;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  justify-content: center;
`
export const LabelWithValueContainer = styled.div`
  display: flex;
  flex-direction: ${props => props.vertical ? "column" : "row"};
  align-items: ${props => props.vertical ? "flex-start" : "center"};
  gap: 0.2rem;
`
export const LabelText = styled.p`
  color: #1A202C;
  font-size: 0.9rem;
  font-weight: 400;
`
export const LabelText2 = styled.p`
  color: #374151;
  font-size: 0.9rem;
  font-weight: 600;
`
export const ValueText = styled.p`
  color: #2D3748;
  font-size: 1.2rem;
  font-weight: 600;
`
export const StatsWithIconContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
`
export const DescriptionText = styled.p`
  color: #6B7280;
  font-size: 0.8rem;
  font-weight: 400;
`
export const StatsGroupContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 3rem;
  padding: 1.5rem 0;
  border-top: 1px solid #E2E8F0;
  border-bottom: 1px solid #E2E8F0;
`
export const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  flex: 1;
`
