import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";

export const ProductSelectionContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
`;
export const Button = styled.button`
  border: 1px solid #1C2536;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: #314874;
  font-size: 0.8rem;
  font-weight: 400;
  color: #FFFFFF;
  padding: 0.5rem 0.8rem;
  border-radius: 2rem;
  cursor: pointer;

  img {
    filter: invert(100%);
    margin-top: 2px;
  }

  @media screen and ${devices.mobile} {
    padding: 0.2rem 0.5rem 0.3rem 0.5rem;
    border-radius: 0.8rem;
    gap: 0.3rem;

    span {
      display: none;
    }
  }
`
export const OptionsContainer = styled.div`
  position: absolute;
  top: calc(100% + 0.3rem);
  left: 0;
  background-color: #1c2536;
  z-index: 5;
  display: flex;
  flex-direction: column;
  border-radius: 0.3rem;
  min-width: 100%;
`
export const Option = styled.div`
  padding: 0.8rem;
  font-size: 0.8rem;
  font-weight: 400;
  color: #FFFFFF;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  span {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    white-space: nowrap;
  }

  img:last-child {
    filter: invert(50%);
  }

  &:hover {
    background-color: #202E49;
  }
`

