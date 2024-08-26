import styled from "styled-components";
import { devices, SIZES } from "../../constants/AppConstants";

export const ProgrammaticContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-x: hidden;

  .SearchFilter {
    top: 2.5rem !important;
  }

  .ExtendedFilter {
    top: 2.5rem !important;
  }

  .Multiselect {
    top: 2.5rem !important;
  }

  .embeddedDashboard {
    height: ${(props) =>
    props.isCurrentDashboardUADashboard
      ? "calc(100vh - 15rem)"
      : "calc(100vh - 3.5rem)"};
    width: calc(100% + 7rem);
    margin: 0 1.5rem 0 -3.5rem;
  }

  @media screen and ${devices.mobile} {
    .embeddedDashboard {
      width: 100%;
      height: ${(props) =>
    props.isCurrentDashboardUADashboard
      ? "calc(100vh - 19rem)"
      : "calc(100vh - 3.5rem)"};
      margin: 0 0 0 0;
    }
  }

  @media screen and (min-width: ${SIZES.MOBILE}) and (max-width: ${SIZES.TABLET}) {
    .embeddedDashboard {
      width: 100%;
      height: ${(props) =>
    props.isCurrentDashboardUADashboard
      ? "calc(100vh - 19rem)"
      : "calc(100vh - 3.5rem)"};
      margin: 0 0.75rem 0 0;
    }
  }

  @media only screen and (min-width: ${SIZES.TABLET}) and (max-width: 1215px) {
    .embeddedDashboard {
      width: calc(100% + 2rem);
      height: calc(-13rem + 100vh);
      margin: 0 0.76rem 0 -1rem;
    }
  }

  @media only screen and (min-width: 1215px) and (max-width: 1376px) {
    .embeddedDashboard {
      width: calc(100% + 3rem);
      height: calc(-13rem + 100vh);
      margin: 0 0.76rem 0 -1.5rem;
    }
  }

  @media only screen and (min-width: 1376px) and (max-width: 1536px) {
    .embeddedDashboard {
      width: calc(100% + 7rem);
      height: calc(-13rem + 100vh);
      margin: 0 0.76rem 0 -3.5rem;
    }
  }
`;
export const ContentContainer = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media screen and ${devices.mobile} {
    padding: 2rem 1rem;
  }
`
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1rem;

  @media screen and ${devices.mobile} {
    flex: 1;
    width: 100%;
    padding: 0 1rem 0.5rem 1rem;
    flex-direction: column-reverse;
    gap: 1rem;
    align-items: flex-start;
    border-bottom: 1px solid rgb(203, 213, 224);

    .Datepicker__mobile {
      width: 100%;
    }
  }
`
export const EmptyContainer = styled.div`
  min-height: 65vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
