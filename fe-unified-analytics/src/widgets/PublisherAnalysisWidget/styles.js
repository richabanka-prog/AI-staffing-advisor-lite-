import styled from 'styled-components';

export const PublisherAnalysisContainer = styled.div`
    flex:0.35;
    background: #FFFFFF;
    border-radius: 0.5rem;
    padding: 0.5rem;
    /* border: 1px solid #E2E8F0; */
    grid-area: six;
`;
export const EmptyContainer = styled.div`
    flex:0.20;
    min-height: 40vh;
    display: flex;
    align-items: center;
    justify-content: center;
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
    padding: 0.4rem 1.2rem 1.6rem 1.2rem;
`;
export const Filters = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
`;
export const ChartContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;

    .chart-container {
        position: relative;
    }
`;
export const Circle = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    margin: auto;
    border-radius: 50%;
    background: transparent;
    /* mix-blend-mode: difference; */
    border: 2px solid rgba(255, 255, 255, 0.1);
    /* border: 1px solid #A4A4A4; */

    &:before {
        content: ${(props) => `"${props.text}"`};
        position: absolute;
        left: 0;
        right: 0;
        top: -20px;
        margin: 0 auto;
        font-weight: 400;
        font-size: 0.8rem;
        /* color: rgba(255, 255, 255, 0.6); */
        color: #FFFFFF;
        mix-blend-mode: difference;
        text-align: center;
    }
`;
export const LegendsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    margin-left:1.2rem;
`;
export const LegendContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;
export const Legend = styled.div`
    height: 0.5rem;
    width: 1rem;
    border-radius: 0.4rem;
    background: ${props => props.color};
`;
export const Text = styled.span`
    font-size: 0.9rem;
    font-weight: 400;
    color: #6B7280;
`;