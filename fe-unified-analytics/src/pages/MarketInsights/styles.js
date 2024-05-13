import styled from "styled-components";
import { devices } from "../../constants/AppConstants";

export const MarketInsightsContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  background-color: #f4f5fc;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .embeddedDashboard {
    height: calc(-3.5rem + 100vh);
    width: calc(100% + 7rem);
    margin: 0px 1.5rem 0px -3.5rem;
  }

  @media screen and ${devices.mobile} {
    .embeddedDashboard {
      height: calc(-11.5rem + 100vh);
      width: calc(100% + 4rem);
      margin: 0px 1.5rem 0px -2rem;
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
