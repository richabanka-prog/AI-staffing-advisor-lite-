import styled from "styled-components";
import { V3_CARD_WIDTH, V3_CARD_GAP } from "../shared/styles";

export const RowContainer = styled.div`
  width: 100%;
  position: relative;
`;

export const CarouselViewport = styled.div`
  width: 100%;
  position: relative;
  overflow: hidden;
`;

export const CarouselTrack = styled.div`
  display: flex;
  gap: ${V3_CARD_GAP}px;
  transition: transform 0.35s ease-in-out;
  transform: translateX(${({ offset }) => offset}px);
`;

export const CardSlot = styled.div`
  width: ${({ $width }) => `${$width || V3_CARD_WIDTH}px`};
  flex-shrink: 0;
  display: flex;
`;

export const LoadingCard = styled.div`
  width: 100%;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 168px;
`;

export const NextButtonOverlay = styled.div`
  position: absolute;
  right: -1px;
  top: 0;
  bottom: 0;
  width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: ${({ $visible }) => ($visible ? "auto" : "none")};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 0.2s ease-in-out;
  background: linear-gradient(to right, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.9) 40%);
  z-index: 2;
`;

export const PrevButtonOverlay = styled.div`
  position: absolute;
  left: -1px;
  top: 0;
  bottom: 0;
  width: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: ${({ $visible }) => ($visible ? "auto" : "none")};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 0.2s ease-in-out;
  background: linear-gradient(to left, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.9) 40%);
  z-index: 2;
`;

export const NextButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #303f9f;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  color: #ffffff;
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
  background: #303f9f;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  color: #ffffff;
  transition: background 0.15s;

  &:hover {
    background: #283593;
  }

  svg {
    font-size: 18px;
  }
`;
