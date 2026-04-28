import styled from "styled-components";

export const InfoPopupContainer = styled.div`
  position: relative;
  overflow: visible;
  display: flex;
  /* z-index: 999; */
`;

export const PopupContainer = styled.div`
  display: none;

  ${InfoPopupContainer}:hover & {
    display: block;
  }
`;
export const TextContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: -3.5rem;
  min-width: 12rem;
  max-width: 15rem;
  padding: 1rem 1.2rem;
  z-index: 1000;
  background-color: #ffffff;
  white-space: normal;
`;
export const Arrow = styled.div`
  position: absolute;
  top: 1.4rem;
  left: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;
