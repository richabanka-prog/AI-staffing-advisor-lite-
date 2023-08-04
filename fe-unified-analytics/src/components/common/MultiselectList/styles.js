import styled from 'styled-components'

export const MultiselectContainer = styled.div`
  border: 1px solid #E2E8F0;
  border-radius: 0.4rem;
  background-color: #FAFAFA;
`
export const Header = styled.div`
  background-color: ${props => props.type === "dimension" ? "#D7DAEB" : "#B8E8E5"};
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: #252F3F;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #D7DAEB;
`;
export const SectionContainer = styled.div`
  overflow-y: scroll;
  /* flex: 1; */
  max-height: 46vh;
  background-color: #FAFAFA;
`
export const Section = styled.div`
  border-top: 1px solid #E2E8F0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
`
export const SectionTitle = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: #292929;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;
`
export const SectionBody = styled.div`
  padding-left: 1rem;
  display: flex;
  flex-direction: column;
`
export const Arrow = styled.img`
  cursor: pointer;
  transform: ${props => props.rotate ? "none" : "rotateZ(270deg)"};
  height: 0.7rem;
  width: 0.7rem;
`
export const EmptyContainer = styled.div`
  padding: 0.5rem;
  background-color: #FAFAFA;
  height: 100%;
  min-height: 40vh;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #9fa6b2;
`;