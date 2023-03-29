import styled from 'styled-components';

export const SourceWiseSpendContainer = styled.div`
  background: #FFFFFF;
  border-radius: 0.5rem;
  padding: 0.5rem;
  border: 1px solid #E2E8F0;
  flex:0.65;
  margin-right:16px;

  .highcharts-area.zone-1 {
    fill: #5C6BC0;
    opacity: 0.4;
  }

  .highcharts-area.zone-2 {
    fill: #4DCFE1;
    opacity: 0.4;
  }

  .highcharts-area.zone-3 {
    fill: #7FC485;
    opacity: 0.4;
  }
`;
export const EmptyContainer = styled.div`
    min-height: 50vh;
    display: flex;
    align-items: center;
    justify-content: center;
`;
export const HeaderContainer = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 1rem 1.2rem;
`;
export const LegendsContainer = styled.div`
    display: flex;
    gap: 0.7rem;
`;
export const LegendContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;
export const Legend = styled.div`
    height: 5px;
    width: 10px;
    background: ${props => props.legend === 'Career Site' ? '#87C88C' : props.legend === 'Organic' ? '#4DCFE1' : '#5C6BC0'};
`;
export const Text = styled.span`
    font-size: 0.9rem;
    font-weight: 400;
    color: #475467;
`;
