import styled from "styled-components";
import { SubheaderContainer } from "../../components/Subheader/styles";
import { SIZES, devices } from "../../constants/AppConstants";

export const CareerSiteContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  background-color: #f4f5fc;
  padding: 1rem 0;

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
`
export const EmptyContainer = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;
