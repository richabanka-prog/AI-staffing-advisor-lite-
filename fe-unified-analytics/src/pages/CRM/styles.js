import styled from "styled-components";
import { devices, SIZES } from "../../constants/AppConstants";

export const CRMContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  padding: 2rem 7rem;

  .embeddedDashboard {
    height: calc(-3.5rem + 100vh);
    width: calc(100% + 7rem);
    margin: 0 1.5rem 0 -3.5rem;
  }

  @media screen and ${devices.tablet} {
    .embeddedDashboard {
      height: calc(-11.5rem + 100vh);
        width: calc(100% + 0rem);
        margin: 0px 0rem 0px 0rem;
    }
  }

  @media only screen and (min-width: ${SIZES.TABLET}) and (max-width: 1215px) {
    .embeddedDashboard {
      width: calc(100% - 0.5rem);
      height: calc(-11.5rem + 100vh);
      margin: 0px 0.5rem 0px 0rem;
    }
  }
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x: hidden;
  padding: 1rem 0;
`
export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 1rem;
`
export const EmptyContainer = styled.div`min-height: 70vh;
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
