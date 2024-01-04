import styled from "styled-components";

export const HamburgerMenuContainer = styled.div`
  background-color: black;
  opacity: 0.9;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;

export const RouteName = styled.div`
  color: #ffffff;
  font-size: ${(props) => (props.isActive ? "2rem" : "1.75rem")};
  font-style: normal;
  font-weight: 400;
  line-height: 2.5rem;
  cursor: pointer;
`;

export const HamburgerMenuList = styled.div`
  position: fixed;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
`;

export const HamburgerMenuItem = styled.div`
  margin-top: 1rem;
  cursor: ${(props) => (props.isActive ? "pointer" : "not-allowed")};
  pointer-events: ${(props) => (props.isActive ? "none" : "auto")};
`;
