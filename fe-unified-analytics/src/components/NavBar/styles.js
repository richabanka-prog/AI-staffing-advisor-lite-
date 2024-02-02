import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const NavBarContainer = styled.div`
  min-height: 3.5rem;
  background-color: #1c2536;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0px 20px 0px 20px;

  svg {
    color: #ffffff;
  }
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

export const Title = styled.span`
  font-style: normal;
  font-weight: 500;
  font-size: 1.1rem;
  color: #e8eaf6;

  // @media screen and ${devices.tablet} {
  //   display: none;
  // }
`;

export const ProfileContainer = styled.div``;

export const HamburgerMenuContainer = styled.span`
  display: none;

  // @media screen and ${devices.tablet} {
  //   display: block;
  //   z-index: 3;
  //   cursor: pointer;
  // }
`;
