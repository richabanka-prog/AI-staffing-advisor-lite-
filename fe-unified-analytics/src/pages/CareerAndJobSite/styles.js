import styled from "styled-components";
import { SIZES, devices } from "../../constants/AppConstants";
import { SaveScheduleContainer, Text } from "../../components/common/Subheader/styles";

export const CareerAndJobSiteContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  padding: 2rem;
  overflow-x: hidden;

  .embeddedDashboard {
    height: calc(-3.5rem + 100vh);
    width: calc(100% + 7rem);
    margin: 0 1.5rem 0 -3.5rem;
  }

  @media screen and ${devices.mobile} {
    padding: 2rem 1rem;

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
      height: calc(-11.5rem + 100vh);
      width: calc(100% + 4rem);
      margin: 0px 0rem 0 0;
    }
  }

  @media only screen and (min-width: ${SIZES.TABLET}) and (max-width: 1215px) {
    .embeddedDashboard {
      width: calc(100% + 2rem);
      height: calc(-11.5rem + 100vh);
      margin: 0 0.75rem 0 -1rem;
    }
  }

  @media only screen and (min-width: 1215px) and (max-width: 1376px) {
    .embeddedDashboard {
      width: calc(100% + 2.5rem);
      height: calc(-13rem + 100vh);
      margin: 0 0.76rem 0 -1.4rem;
    }
  }

  @media only screen and (min-width: 1376px) and (max-width: 1536px) {
    .embeddedDashboard {
      width: calc(100% + 7rem);
      height: calc(-13rem + 100vh);
      margin: 0 0.76rem 0 -3.5rem;
    }
  }
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 0;
`
export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-bottom: 1rem;
  ${SaveScheduleContainer} {
    /* margin-top: ${props => props.isTabView ? "-8rem" : "-3.5rem"}; */
    @media screen and ${devices.mobile}{
      margin-top: 0rem;
    }
  }
  ${Text} {
    /* margin-top: ${props => props.isTabView ? "2rem" : "3rem"}; */

    @media screen and ${devices.mobile}{
      margin-top: 0rem;
    }
  }
`
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: -3rem;

  @media screen and ${devices.mobile} {
    flex: 1;
    width: 100%;
    padding: 0 1rem 1rem 1rem;
    flex-direction: column-reverse;
    gap: 1rem;
    align-items: flex-start;
    border-bottom: 1px solid rgb(203, 213, 224);
    margin-top: 0rem;

    .Datepicker__mobile {
      width: 100%;
    }
  }
`
export const EmptyContainer = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TabContainer = styled.div`
  display: flex;
  align-items: center;
  background-color: #e2e8f0;
  padding: 6px;
  width: fit-content;
  border-radius: 6px;
  div {
    gap: 4px;
    @media screen and ${devices.mobile} {
      display: flex;
      width: 100%;
    }
  }
  a {
    text-decoration: none;
  }
  @media screen and ${devices.mobile} {
    display: flex;
    width: 100%;
    position: static;
  }
`;