import styled from "styled-components";

import { checked, uncheck } from "../../../assets/icons";

export const CheckboxContainer = styled.div`
  padding: 0 0.7rem;
  display: flex;
  align-items: center;

  input[type="checkbox"] {
    display: none;
  }

  input[type="checkbox"] + label {
    background-image: url(${uncheck});
    height: 1rem;
    width: 1rem;
    display: inline-block;
  }

  input[type="checkbox"]:checked + label {
    background-image: url(${checked});
    height: 1rem;
    width: 1rem;
    display: inline-block;
  }
`;

export const Label = styled.label`
  padding: 1rem;
  display: flex;
  margin-right: 0.2rem;
  justify-content: center;
  align-items: center;
  background-repeat: no-repeat;
  background-position: center center;
  background-size: initial;
  cursor: ${props => props.disabled ? "not-allowed" : "pointer"};

  &:hover {
    background-color: #ededed;
    border-radius: 50%;
  }
`;
