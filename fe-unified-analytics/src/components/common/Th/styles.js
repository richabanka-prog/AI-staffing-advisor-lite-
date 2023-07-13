import styled from "styled-components";

export const ThContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  font-size: 0.9rem;
  font-weight: 510;
  color: #374151;
  padding: 1rem;
  padding-right: 0;

  .OptionsPosition {
    position: absolute;
    top: 3rem;
    right: -5.5rem;
    z-index: 2;
  }
`
export const OptionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.1rem;
`
export const ImageContainer = styled.div`
  cursor: pointer;
  padding: 0.3rem;
  border-radius: 0.2rem;
  background-color: ${props => props.active ? "#D8DBEF" : "initial"};

  &:hover {
    background-color: #D8DBEF;
  }
`