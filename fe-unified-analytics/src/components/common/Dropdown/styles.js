import styled from 'styled-components';

export const DropdownContainer = styled.div`
    position: relative;
    z-index: 1;
`;
export const Button = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    background-color: #FFFFFF;
    padding: 0.5rem 1rem;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 0.3rem;
    color: #374151;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;

    img {
        transform: ${props => props.active ? 'rotateX(180deg)' : 'initial'}
    }
`;
export const OptionsContainer = styled.div`
    position: absolute;
    left: 0;
    min-width: 100%;
    background: #FFFFFF;
    border: 1px solid #CBD5E0;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.06), 0px 4px 6px rgba(0, 0, 0, 0.1);
    border-radius: 0.4rem;
    overflow-y: hidden;
`;
export const Option = styled.div`
    padding: 0.7rem 0.7rem;
    font-weight: 400;
    font-size: 0.9rem;
    color: #374151;
    cursor: pointer;
    white-space: nowrap;

    &:hover {
        background-color: #EDF2F7;
    }
`;
