import styled from "styled-components";
import { Item } from "../../TopCompetitors/InfoDropdown/DropdownContent/styles";

export const InfoDropdownContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const ValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const Value = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: #303f9f;
  cursor: pointer;
  position: relative;
`;
export const Arrow = styled.div`
  position: absolute;
  top: ${({ position }) => (position === "top" ? "-0.3rem" : "1.1rem")};
  left: -5px;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: ${({ position }) => (position === "bottom" ? "10px solid #e2e8f0" : "0")};
  border-bottom: ${({ position }) => (position === "top" ? "10px solid #e2e8f0" : "0")};
  transform: rotateZ(180deg);
`;
export const DropdownContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: ${({ position }) => (position === "top" ? "initial" : "1.6rem")};
  bottom: ${({ position }) => (position === "bottom" ? "initial" : "1.4rem")};
  left: -3rem;
  min-width: 6rem;
  padding: 1rem 1.2rem;
  z-index: 1;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const Description = styled.p`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 400;

  ${Item} {
    white-space: nowrap;
  }
`;
