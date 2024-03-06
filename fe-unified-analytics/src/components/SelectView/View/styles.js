import styled from "styled-components";

export const ViewContainer = styled.div`
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  border-radius: 0.3rem;
  padding: 1rem;

  &:hover {
    background-color: #DFE4FF;
  }
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`
export const Selections = styled.div`
  display: flex;
  align-items: center;
  color: #6A7185;
  font-size: 0.8rem;
  font-weight: 400;
`
export const OptionsContainer = styled.div`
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

  ${ViewContainer}:hover & {
    border-color: #d0d5dd;
  }

  .View__options {
    position: absolute;
    top: ${props => props.isLast ? "initial" : "100%"};
    bottom: ${props => props.isLast ? "100%" : "initial"};
    right: 0;
    z-index: 2;
  }
`
export const EditContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  .View__edit_button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.4rem 0.6rem;

    &:hover {
      background-color: #E2E6F1;
    }

    img {
      height: 0.8rem;
      width: 0.8rem;
    }
  }

  .View__text_input {
    
    ${ViewContainer}:hover & {
      border-color: #d0d5dd;
      border-radius: 0.3rem;
    }
  }
`
export const TextContainer = styled.div`
  flex: 1;
`
