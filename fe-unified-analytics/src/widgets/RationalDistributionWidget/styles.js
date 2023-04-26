import styled from "styled-components";

export const RationalDistributionContainer = styled.div`
  width: 100%;
  background: #ffffff;
  border-radius: 0.5rem;
  /* padding: 0.5rem; */
  /* border: 1px solid #E2E8F0; */
  grid-area: four;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 36vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
    font-size: 1rem;
  }
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0.4rem 1.2rem 1rem 1rem;
`;
export const Filters = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const ChartsContainer = styled.div`
  display: flex;
`;
export const Chart = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 36vh;
  border-right: 2px solid #f3f3f3;

  &:last-child {
    border: none;
  }

  .highcharts-label span {
    font-weight: 400;
    font-size: 0.8rem;
    color: #252f3f;
  }

  .empty {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .loading-icon {
    font-size: 2rem;
    animation: animate 1s infinite;
  }

  @keyframes animate {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(720deg);
    }
  }
`;
export const ChartHeader = styled.div`
  background-color: #fcfdfe;
  border: 1px solid #e7e7e7;
  border-right: none;
  border-left: none;
  padding: 0 0 0 1rem;
  min-height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .Rational__Dropdown {
    background: #ffffff;

    button {
      border: none;
      border-left: 1px solid rgba(0, 0, 0, 0.12);
      border-radius: 0;
    }

    div {
      top: 110%;
    }
  }
  .Demographic__label {
    color: #374151;
    font-size: 0.9rem;
    font-weight: 500;
    padding-right: 0.6rem;
  }
`;
export const ChartTitle = styled.span`
  text-transform: uppercase;
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 600;
`;
export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #6b7280;
`;
