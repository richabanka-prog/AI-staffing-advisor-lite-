import styled from "styled-components";

export const SourceWiseSpendContainer = styled.div`
  background: #ffffff;
  border-radius: 0.5rem;
  grid-area: five;
  position: relative;

  .highcharts-area.zone-1 {
    fill: #5c6bc0;
    opacity: 0.4;
  }

  .highcharts-area.zone-2 {
    fill: #4dcfe1;
    opacity: 0.4;
  }

  .highcharts-area.zone-3 {
    fill: #7fc485;
    opacity: 0.4;
  }
`;
export const EmptyContainer = styled.div`
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
  }
`;
export const HeaderContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0.9rem 1rem 1rem;
  height: 75px;
  box-sizing: border-box;
`;

export const LegendsContainer = styled.div`
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
  position: fixed;
  z-index: 2;
  left: 1rem;
  bottom: 1rem;
`;

export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 17px;
  box-sizing: border-box;
`;

export const Legend = styled.div`
  height: 5px;
  width: 10px;
  background: ${(props) => props.legend};
`;

export const Text = styled.span`
  font-size: 0.9rem;
  font-weight: 400;
  color: #475467;
`;
