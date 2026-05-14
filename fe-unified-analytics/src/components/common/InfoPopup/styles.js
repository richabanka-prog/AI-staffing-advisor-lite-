import styled from "styled-components";

export const InfoPopupContainer = styled.div`
  position: relative;
  overflow: visible;
  display: flex;
`;

export const PopupContainer = styled.div`
  position: fixed;
  z-index: 1001;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
`;
export const TextContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: relative;
  min-width: 12rem;
  max-width: 15rem;
  padding: 1rem 1.2rem;
  background-color: #ffffff;
  white-space: normal;
`;
export const Arrow = styled.div`
  flex-shrink: 0;
  width: 0;
  height: 0;
  margin-bottom: -1px;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;
