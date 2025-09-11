import styled from 'styled-components';

export const TooltipContainer = styled.span`
    min-width: 4rem;
    /* background-color: rgba(31, 31, 31, 0.9); */
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-family: 'San Francisco' !important;
    z-index: 103;
`;
export const Title = styled.div`
    color: rgb(194,194,194);
    font-size: 0.9rem;
    text-transform: capitalize;
`;
export const TextContainer = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 0.8rem;
    align-items: center;
`;
export const Text = styled.span`
    color: rgba(255, 255, 255) !important;
    font-style: normal;
    font-weight: 500;
    font-size: 0.8rem;
`;