import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";

export const SidebarContainer = styled.div`
  width: 14rem;
  background: #fff;
  padding: 1rem;
  border-right: 1px solid #E2E8F0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: absolute;
  height: 100%;

  @media screen and ${devices.mobile} {
    display: none;
  }
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.5rem 1rem 0.3rem 1rem;

  span {
    padding-top: 0.4rem
  }
`
export const Title = styled.span`
  font-style: normal;
  font-weight: 600;
  font-size: 1.1rem;
  color: #3D4759;

  @media screen and ${devices.mobile} {
    display: none;
  }
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`
export const OverviewContainer = styled.div`
  img {
    height: 20px;
    width: 20px
  }
`
export const EmptyContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`
export const SubContentContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction : column;
  gap : 8px;
`
