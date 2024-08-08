import styled from "styled-components";
import { SubheaderContainer } from "../../components/common/Subheader/styles";
import { SIZES, devices } from "../../constants/AppConstants";

export const JobSiteContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;

  ${SubheaderContainer} & {
    padding: 1rem 0 1.5rem 0 !important;
    background-color: red;
  }

  .embeddedDashboard {
    height: calc(-3.5rem + 100vh);
    width: calc(100% + 7rem);
    margin: 0px 1.5rem 0px -3.5rem;
  }

  @media screen and ${devices.tablet} {
    .embeddedDashboard {
      height: calc(-11.5rem + 100vh);
      width: calc(100% + 4rem);
      margin: 0px 0rem 0px -2rem;
    }
  }

  @media only screen and (min-width: ${SIZES.TABLET}) and (max-width: 1215px) {
    .embeddedDashboard {
      width: calc(100% + 4rem);
      height: calc(-11.5rem + 100vh);
      margin: 0px 0.5rem 0px -2rem;
    }
  }
`
export const ContentContainer = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x : hidden;
  margin-bottom: 3rem;
`
export const EmptyContainer = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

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