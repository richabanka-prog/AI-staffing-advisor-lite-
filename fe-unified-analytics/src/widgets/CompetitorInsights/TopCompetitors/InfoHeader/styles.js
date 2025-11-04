import styled from "styled-components"

export const InfoHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 100%;
  width: 100%;
`
export const Title = styled.p`
`

export const IconContainer = styled.div`
  position: relative;
  overflow: visible;
  display: flex;
`;
export const InfoContainer = styled.div`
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
  z-index: 2;
  background-color: #ffffff;
  white-space: normal;
  text-align: left;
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