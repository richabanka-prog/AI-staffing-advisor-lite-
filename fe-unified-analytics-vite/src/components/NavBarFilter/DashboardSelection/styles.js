import styled from "styled-components";

export const DashboardSelectionContainer = styled.div`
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
  gap: 1rem;
  background: #314874;
  font-size: 0.8rem;
  font-weight: 400;
  color: #FFFFFF;
  padding: 0.7rem 1rem;
  border-radius: 2rem;
  cursor: pointer;

  img {
    filter: invert(100%);
    margin-top: 2px;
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
  padding: 1rem;
  font-size: 0.8rem;
  font-weight: 400;
  color: #FFFFFF;
  cursor: pointer;

  &:hover {
    background-color: #202E49;
  }
`

