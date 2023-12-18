import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const SidebarContainer = styled.div`
  width: 4rem;
  background: #fff;
  color: #e2e8f0;
  /* border-right: 1px solid #e2e8f0; */
  border-width: 0px, 1px, 0px, 0px;
  border-style: solid;
  border-color: #e2e8f0;
  padding: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  z-index: 2;
  position: absolute;
  height: 100%;

  // @media screen and ${devices.tablet} {
  //   display: none;
  // }
`;
