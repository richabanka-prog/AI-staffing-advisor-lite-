import styled from "styled-components";

export const NavButtonContainer = styled.div`
  font-size: 0.9rem;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.3rem;
  background-color: #ffffff;

  &:hover {
    background-color: #edf2f7;
  }

  &.marketing-insights .content-top {
    margin-left: -80px;
  }

  &.marketing-insights .box-top::after {
    left: calc(50% - 1.5rem);
  }
`;
