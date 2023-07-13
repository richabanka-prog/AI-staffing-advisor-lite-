import styled, { css } from "styled-components";

export const NavButtonContainer = styled.div`
  font-size: 0.9rem;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.3rem;
  background-color: ${props => props.active ? "#EDF2F7" : "#FFFFFF"};

  &:hover {
    background-color: #EDF2F7;
  }
`