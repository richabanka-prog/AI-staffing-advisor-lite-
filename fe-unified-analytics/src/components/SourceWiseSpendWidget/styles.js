import styled from 'styled-components';

export const SourceWiseSpendContainer = styled.div`
  width: 100%;
  background: #FFFFFF;
  border-radius: 0.5rem;
  padding: 0.5rem;

  .highcharts-area.zone-1 {
    fill: #5C6BC0 !important;
    opacity: 0.4;
  }

  .highcharts-area.zone-2 {
    fill: #4DCFE1 !important;
    opacity: 0.4;
  }

  .highcharts-area.zone-3 {
    fill: #7FC485 !important;
    opacity: 0.4;
  }
`;
export const EmptyContainer = styled.div`
    width: 100%;
    min-height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
`;
export const HeaderContainer = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 15px 20px;
`;
export const LegendsContainer = styled.div`
    display: flex;
    gap: 10px;
`;
export const LegendContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;
export const Legend = styled.div`
    height: 5px;
    width: 10px;
    background: ${props => props.legend === 'Career Site' ? '#87C88C' : props.legend === 'Organic' ? '#4DCFE1' : '#5C6BC0'};
`;
export const Title = styled.span`
    color: #252F3F;
    font-size: 1.1rem;
    font-weight: 500;
`;
export const Text = styled.span`
    font-size: 1.1rem;
    font-weight: 400;
    color: #475467;
`;