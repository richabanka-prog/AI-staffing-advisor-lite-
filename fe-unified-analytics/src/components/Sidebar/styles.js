import styled, { css } from 'styled-components';

export const SidebarContainer = styled.div`
    width: 4rem;
    background: #fff;
    color: #e2e8f0;
    border-right: 1px solid #e2e8f0;
    padding: 0.8rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    ${(props) =>
        props.closed &&
        css`
        display: none;
        transition: opacity 1s ease-out;
        `}
`;
export const NavButton = styled.div`
    color: #4b5563;
    font-size: 0.9rem;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 400;
    ${(props) =>
        props.active &&
        css`
        background: #303f9f;
        border-radius: 0.4rem;
        color: #fff;
        font-weight: 600;
        img {
            filter: brightness(0) invert(1);
        }
        `}
`;