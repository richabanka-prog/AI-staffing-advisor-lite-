import styled from "styled-components";

export const ActionContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  position: relative;

  .Action__options {
    position: absolute;
    top: 1.4rem;
    left: 1.4rem;
    z-index: 2;
  }
`;
export const IconContainer = styled.div`
  height: 1.4rem;
  width: 1.2rem;
  border-radius: 0.3rem;
  border: 1px solid #e2e6f1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem;
  cursor: pointer;
`;

export const OptionsListContainer = styled.div`
  position: fixed;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  box-shadow: 0px 1px 3px 0px #0000001a;
  box-shadow: 0px 1px 2px 0px #0000000f;
  border-radius: 0.3rem;
  border: 1px solid #e8e8e8;
`;
export const Option = styled.div`
  background-color: #ffffff;
  font-size: 0.8rem;
  font-weight: 400;
  color: #252f3f;
  padding: ${(props) => (props.icon ? "0.8rem 1rem" : "0.5rem 1rem")};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.7rem;
  white-space: nowrap;

  &:hover {
    background-color: #f6f6f6;
  }
`;
