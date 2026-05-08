import styled from "styled-components";
import { Box } from "../common/Tooltip/styles";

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
export const TitleAndFilterContainer = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-left: 2rem;
  width: 14rem;
`;
export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  height: 100%;
`;

export const Title = styled.span`
  font-style: normal;
  font-weight: 500;
  font-size: 1rem;
  color: #e8eaf6;
`;

export const ProfileContainer = styled.div`
  display: flex;
  align-items: center;

  @keyframes pulse {
    0% {
      transform: scale(0.5);
    }
    25% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.5);
    }
    75% {
      transform: scale(1);
    }
    100% {
      transform: scale(0.5);
    }
  }

  .BgIcon {
    filter: brightness(2);
    position: absolute;
    top: 0;
    right: 20px;
    height: 18px;
    width: 18px;
    animation: pulse 1s infinite;
    transform-origin: center;
  }
  gap: 0.2rem;
`;

export const AppSwitcher = styled.div``;

export const NotificationIcon = styled.div`
  display: ${({ display }) => (display ? "block" : "none")};
  background-color: red;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  position: absolute;
  top: -4px;
  right: -4px;
  width: 16px;
  height: 16px;
  background-color: red;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 10px;
  font-weight: 700;
`;

export const RoadmapLogo = styled.div`
  position: relative;
  top: 3px;
  margin-right: 10px;
`;
export const InsightIconContainer = styled.div`
  background-color: ${({ animate }) => (animate ? "transparent" : "#FFFFFF")};
  position: relative;
  z-index: 0;
  width: 108px;
  height: 36px;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-right: 20px;
  overflow: hidden;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};

  ${Box} {
    text-transform: none !important;
  }

  &:hover {
    scale: 1.05;
    transition: scale 0.2s ease-in-out;
  }

  @keyframes rotate {
    100% {
      transform: rotate(1turn);
    }
  }

  &::before {
    display: ${({ animate }) => (animate ? "block" : "none")};
    content: "";
    position: absolute;
    z-index: -2;
    left: -50%;
    top: -50%;
    width: 200%;
    height: 200%;
    border: 1.5px solid;
    background-color: transparent;
    background-repeat: no-repeat;
    background-size:
      50% 50%,
      50% 50%;
    background-position:
      0 0,
      100% 0,
      100% 100%,
      0 100%;
    background-image: linear-gradient(#ffffffbf, #ffffffbf);
    animation: rotate 2s linear infinite;
  }

  &::after {
    display: ${({ animate }) => (animate ? "block" : "none")};
    content: "";
    position: absolute;
    z-index: -1;
    left: 1px;
    top: 1px;
    padding: 0.5rem 1rem;
    width: calc(100% - 2px);
    height: calc(100% - 2px);
    background: linear-gradient(115.64deg, #1976d2 -35.94%, #283593 30.57%, #ec407a 168.42%);
    box-shadow: 0px 0px 8px 0px #ffffff1a;
    border-radius: 20px;
    filter: brightness(1.5);
  }
`;

export const InsightText = styled.span`
  color: ${({ animate }) => (animate ? "#FFFFFF" : "#131A39")};
  font-size: 14px;
  font-weight: 600;
  line-height: 36px;
`;
