import styled from "styled-components";
import { devices, SIZES } from "../../constants/AppConstants";

export const MarketInsightsContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x: hidden;

  .embeddedDashboard {
    height: calc(-3.5rem + 100vh);
    width: calc(100% + 7rem);
    margin: 0 1.5rem 0 -3.5rem;
  }

  @media screen and ${devices.mobile} {
    padding: 2rem;

    .embeddedDashboard {
      width: calc(100% + 2rem);
      height: ${(props) =>
    props.isCurrentDashboardUADashboard
      ? "calc(100vh - 19rem)"
      : "calc(100vh - 3.5rem)"};
      margin: 0 0 0 -1rem;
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

export const Title = styled.h3`
  color: #161e2e;
  font-size: 1.2rem;
  font-weight: 600;
`;

export const FiltersContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;

  @media screen and ${devices.mobile} {
    flex-direction: column;
  }
`;

export const EmptyContainer = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
  }
`;

export const HeaderContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  width: fit-content;
`;
