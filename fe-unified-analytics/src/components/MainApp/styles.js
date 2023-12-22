import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const MainAppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f5f5;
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
  margin-left: 4rem;

  // @media screen and ${devices.tablet} {
  //   margin-left: 0;
  // }
`;
