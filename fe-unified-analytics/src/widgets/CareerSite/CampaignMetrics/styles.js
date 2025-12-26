import styled from "styled-components";

export const CampaignMetricsWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${props => props.isEmpty ? "0" : "1.5rem"};
  padding: 1rem 1.5rem;
  background: #FFFFFF;
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`
export const IconContainer = styled.div`
  position: relative;
  overflow: visible;
  display: flex;
`
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: -3.5rem;
  min-width: 12rem;
  max-width: 15rem;
  padding: 1rem 1.2rem;
  z-index: 2;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  position: absolute;
  top: 1.4rem;
  left: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  flex: 1;
  padding: 1rem;
  justify-content: center;

`
export const SpendContainer = styled.div`
  display: flex;
  flex-direction: column;
`
export const SpendValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`
export const SpendValue = styled.h2`
  color: #1A202C;
  font-weight: 500;
  font-size: 2rem;
`
export const DescText = styled.p`
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
`
export const ImpactContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;
`
export const Impact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`
export const ImpactValue = styled.h2`
  color: #252F3F;
  font-weight: 600;
  font-size: 1.5rem;
`
