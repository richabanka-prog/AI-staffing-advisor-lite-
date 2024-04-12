import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";
import { TabContainer } from "../../common/Tab/styles";

export const ViewSelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  /* min-width: 40vw; */
  flex: 1;
  gap: 1rem;
`
export const EmptyContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 20rem;
`
export const Header = styled.div`
  display: flex;
  gap: 1rem;
`
export const ViewsContainer = styled.div`
  max-height: 40vh;
  overflow: auto;

  @media screen and ${devices.mobile} {
   max-height: 50vh;
  }
`
