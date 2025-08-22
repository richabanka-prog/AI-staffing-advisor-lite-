import styled from "styled-components";

export const AccordionContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: #ffffff;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 1rem;
  cursor: pointer;
  border-bottom: 1px solid #E2E8F0;
`;

export const HeaderWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
`

export const IconContainer = styled.div`
  
`

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  /* gap: 0.5rem; */
`

export const Subtitle = styled.p`
  font-size: 14px;
  font-weight: 400;
  color: #3D4759;
`

export const ExpandCollapseButton = styled.div`
  img {
    height: 1.5rem;
    width: 1.5rem;
  }
`