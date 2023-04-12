import styled from 'styled-components';

export const PerformanceMetricsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 100%;
    border-radius: 12px;
    background: #FFFFFF;
    /* border: 1px solid rgba(0, 0, 0, 0.12); */
    padding: 1.5rem 0;
    grid-area: eight;
`;
export const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 24px;
`;
export const TitleContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 1rem;

    .Table-dropdown {
        z-index: 4;
    }
`;
export const Title = styled.span`
    font-size: 0.9rem;
    font-weight: 500;
    color: #252F3F;
`;
export const Campaign = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 0.6rem;
    text-transform: uppercase;
    color: #303F9F;
    font-size: 0.9rem;
    font-weight: 500;
    padding-left: 1rem;

`;
export const PaginationContainer = styled.div`
    align-self: flex-end;
    padding-right: 1rem;
`;