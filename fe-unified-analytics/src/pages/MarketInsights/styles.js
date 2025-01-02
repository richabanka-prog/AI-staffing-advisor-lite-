import styled from "styled-components";
import { devices } from "../../constants/AppConstants";
import { Option, TabContainer } from "../../components/common/Tab/styles";

export const MarketInsightsContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x: hidden;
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

export const TabsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid #CBD5E0;

  ${TabContainer} {
    background-color: inherit;
    gap: 0.5rem;
  }

  ${Option} {
    background-color: inherit;
   padding: 0.5rem 1rem 0.5rem 0;
  }

  a {
    text-decoration: none;
  }
`;
export const ContentContainer = styled.div`
  flex: 1;
`
