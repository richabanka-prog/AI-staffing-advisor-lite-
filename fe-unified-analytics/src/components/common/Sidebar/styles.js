import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";

export const SidebarContainer = styled.div`
  width: 14rem;
  background: #fff;
  padding: 1rem;
  border-right: 1px solid #E2E8F0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  position: absolute;
  height: 100%;

  @media screen and ${devices.mobile} {
    display: none;
  }
`;

