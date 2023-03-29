import styled from 'styled-components';

export const CompareContainer = styled.div`
    background: #FFFFFF;
    border-radius: 0.5rem;
    position: relative;
    /* flex:0.60;   */
    border: 1px solid rgb(226, 232, 240);
    padding-left:16px;
    padding-right:16px;
    grid-area: three;
`;
export const EmptyContainer = styled.div`
    width: 100%;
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
    padding: 1rem 0.4rem 2rem 0.4rem;
`;
export const Filters = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
`;
export const Label = styled.label`
    display: flex;
    align-items: center;
    color: #4B5563;
    font-weight: 400;
    font-size: 0.8rem;
    gap: 0.5rem;
`;
export const Legend = styled.span`
    display: flex;
    align-items: center;
    gap: 0.6rem;

    div {
        display: flex;
        align-items: center;
        gap: 0.3rem;
    }
    .l1 {
        width: 0.8rem;
        height: 0.4rem;
        background-color: #828DEB;
    }
    .l2 {
        width: 0.8rem;
        height: 0.1rem;
        background-color: #202E8C;
    }
`;
export const Link = styled.a`
  color: #283593;
  font-size: 0.9rem;
  font-weight:500;
  cursor: pointer;
  line-height: 28px;
`;
export const Text = styled.span`
    font-size: 0.9rem;
    font-weight: 400;
    color: #7F7F7F;
`;

export const CompareinnerContainer = styled.div`
    display:flex;
    gap:16px
`;