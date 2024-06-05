import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const NavbarFilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  position: relative;
  background-color: #202E49;
  height: 100%;
  padding: ${props => props.isVisible ? "0 1rem" : "0"};

  @media screen and ${devices.mobile} {
    .Navbar__dropdown {
      display: none;
    }
  }

  .FilterChangeModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const NavbarTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  height: 100%;
  justify-content: center;
`

export const SelectionText = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #929AAF;

  @media screen and ${devices.mobile} {
    display: none;
  }
`
export const LabelContainer = styled.div`
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: #E2E6F1;

  .SelectView__arrow {
    transform: ${props => props.isOpen ? "rotate(90deg)" : "rotate(270deg)"};
  }
`
