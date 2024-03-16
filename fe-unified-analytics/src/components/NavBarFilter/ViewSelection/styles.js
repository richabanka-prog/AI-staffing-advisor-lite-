import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";
import { TabContainer } from "../../common/Tab/styles";

export const ViewSelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 40vw;
  gap: 1rem;
`
export const ContentContainer = styled.div`
  position: absolute;
  left: 0;
  top: calc(100% + 0.4rem);
  background-color: #FFFFFF;
  box-shadow: 0px 4px 6px 0px #0000000D;
  box-shadow: 0px 10px 15px 0px #0000001A;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  min-width: 40vw;
  padding: 1.2rem;
  gap: 1rem;
  z-index: 2;

  .SelectView__button {
    padding: 0.4rem 0.6rem;
  }

  .SelectView__SearchBox {
    flex: 1;
  }

  @media screen and ${devices.mobile} {
    background-color: inherit;

    ${TabContainer} & {
      background-color: red;
    }
  }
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
export const TabsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: #ffffff;
  align-items: center;

  a {
    text-decoration: none;
  }
`;
export const ViewsContainer = styled.div`
  max-height: 40vh;
  overflow: auto;
`
