import styled from "styled-components";

export const OptionContainer = styled.div`
  background: ${props => !!props.active ? "#E4E8FF" : "inherit"};
  padding: 0.8rem 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  border-radius: 0.4rem;

  &:hover {
    background-color: #E4E8FF;
    border-radius: 0.4rem;
  }
`;

export const Text = styled.p`
  color: #3D4759;
  font-size: 0.9rem;
  font-weight: 500;

  &:hover {
    color: #303F9F;
  }
`
