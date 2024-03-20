import styled from "styled-components";

export const ActionContainer = styled.div`
  position: relative;
  height: 1.4rem;
  width: 1.2rem;
  border-radius: 0.3rem;
  border: 1px solid #E2E6F1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem;
  cursor: pointer;

  &:last-child {
    .Action__options {
      right: 100%;
      top: -140%;
    }
  }

  .Action__options {
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 2;
  }
`
