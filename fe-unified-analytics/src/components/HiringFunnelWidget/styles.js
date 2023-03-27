import styled from 'styled-components';

export const HiringFunnelContainer = styled.div`
    width: 100%;
    background: #FFFFFF;
    border-radius: 0.5rem;
    padding: 0.5rem;
    position: relative;

    /* .border {
        position: absolute;
        width: 2px;
        height: 60%;
        background: white;
        bottom: 2%;
    }
    .border-1 {
        left: calc(25% - 12px);
    }
    .border-2 {
        left: 50%;
    }
    .border-3 {
        left: calc(75% - 12px);
    } */
`;
export const EmptyContainer = styled.div`
    width: 100%;
    min-height: 50vh;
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
    padding: 1rem 1.2rem;
`;
export const Link = styled.a`
  color: #283593;
  font-weight: 500;
  font-size: 0.9rem;
  cursor: pointer;
`;
export const StatsContainer = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-between;
`;
export const Stats = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1;
    gap: 0.3rem;
    border-right: 1px solid #E2E8F0;
`;
export const Value = styled.span`
    font-size: 1.1rem;
    font-weight: 600;
    color: #252F3F;
`;
export const Stat = styled.span`
    font-size: 0.9rem;
    font-weight: 400;
    color: #7F7F7F;
`;