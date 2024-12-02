import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const NavBarContainer = styled.div`
  height: 3.5rem;
  min-height: 3.5rem;
  background-color: #1c2536;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.2rem 0 0;

  svg {
    color: #ffffff;
  }
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  height: 100%;

  @media screen and ${devices.mobile} {
    gap: 1rem;
    padding: 0 1rem;
  }
`;

export const Title = styled.span`
  font-style: normal;
  font-weight: 500;
  font-size: 1.1rem;
  color: #e8eaf6;

  @media screen and ${devices.mobile} {
    display: none;
  }
`;

export const ProfileContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  .roadmap-logo {
    @media screen and ${devices.mobile} {
      display: none;
    }
  }
`;

export const HamburgerMenuContainer = styled.span`
  display: none;

  @media screen and ${devices.mobile} {
    display: block;
    z-index: 3;
    cursor: pointer;
    margin-top: 0.3rem;
  }
`;

export const AppSwitcher = styled.div`
`;

export const RoadmapNavBarContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  padding-left: 2rem;

  @media screen and ${devices.mobile} {
    display: none;
  }
`;

export const RoadmapNavBarHeader = styled.span`
  font-size: 20px;
  font-weight: 600;
  color: #ffffff;
`;

export const RoadmapIframeBackButton = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const RoadmapIframeBackButtonText = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: #ffffff;
  line-height: 24px;
` 