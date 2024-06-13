import styled from "styled-components";
import { Button, DropdownContainer } from "../../../../components/common/Dropdown/styles";

export const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #FFFFFF;
  border: ${props => props.isMobile ? "none" : "1px solid #E5E7EB"};
  flex: 1;
`
export const Header = styled.div`
  display: ${props => props.isMobile ? "none" : "flex"};
  align-items: center;
  justify-content: space-between;
  background-color: #FCFDFE;
  border-bottom: 1px solid #E5E7EB;
  min-height: 2.5em;
`
export const Title = styled.h3`
  color: #6B7280;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: capitalize;
  letter-spacing: 1px;
  padding: 0.4rem 0.8rem;
`
export const DropdownWrapper = styled.div`
  border-left: 1px solid #E2E8F0;
  background-color: #FFFFFF;
  height: 100%;
  display: flex;
  align-items: center;

  ${Button}  {
    border: none;
    background-color: inherit;
    min-width: fit-content;
  }

  ${DropdownContainer} {
    z-index: 1;
  }
`
export const Body = styled.div`
  flex: 1;
`
