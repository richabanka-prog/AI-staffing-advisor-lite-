import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const MainAppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #F4F5FB;
`;

export const EmptyContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Wrapper = styled.div`
  /* margin-left: 4rem; */
`;

export const ContentContainer = styled.div`
  margin-left: ${props => props.isSidebarExpanded ? "14rem" : "5rem"};
  transition: margin-left 0.3s ease-out;
  /* padding: 0 8rem; */

  @media screen and ${devices.mobile} {
    margin-left: 0;
  }
`;
