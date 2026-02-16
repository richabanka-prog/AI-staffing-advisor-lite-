import styled from "styled-components";

export const QuickInsightsContainer = styled.div`
  background: #FFFFFF;
  padding: 16px 24px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  border: 1px solid #E2E8F0;
  overflow: hidden;
  position: relative;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const InfoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TitleText = styled.span`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: #1A202C;
  white-space: nowrap;
`;

export const ViewAllContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #303F9F;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    opacity: 0.85;
  }

  img {
    margin-left: 0.2rem;
  }
`;

export const CarouselViewport = styled.div`
  overflow: hidden;
  width: 100%;
  position: relative;
`;

export const CarouselTrack = styled.div`
  display: flex;
  gap: 16px;
  transition: transform 0.35s ease-in-out;
  transform: translateX(${({ offset }) => offset}px);
`;

export const NextButtonOverlay = styled.div`
  position: absolute;
  right: -1px;
  top: 58px;
  bottom: 0;
  width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: ${({ visible }) => (visible ? "auto" : "none")};
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  transition: opacity 0.2s ease-in-out;
  background: linear-gradient(to right, rgba(255,255,255,0), rgba(255,255,255,0.9) 40%);
  z-index: 2;
`;

export const PrevButtonOverlay = styled.div`
  position: absolute;
  left: -1px;
  top: 58px;
  bottom: 0;
  width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: ${({ visible }) => (visible ? "auto" : "none")};
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  transition: opacity 0.2s ease-in-out;
  background: linear-gradient(to left, rgba(255,255,255,0), rgba(255,255,255,0.9) 40%);
  z-index: 2;
`;

export const NextButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #303F9F;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  color: #FFFFFF;
  transition: background 0.15s;

  &:hover {
    background: #283593;
  }

  svg {
    font-size: 18px;
  }
`;

export const PrevButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #303F9F;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  color: #FFFFFF;
  transition: background 0.15s;

  &:hover {
    background: #283593;
  }

  svg {
    font-size: 18px;
  }
`;
