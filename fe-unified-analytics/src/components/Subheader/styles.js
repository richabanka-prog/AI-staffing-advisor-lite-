import styled from 'styled-components';

export const SubheaderContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex: 1;
    padding: 1rem;
    /* flex-basis: 100%; */
`;

export const TextContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    span {
        display: flex;
        align-items: center;
        font-size: 1.2rem;
        font-weight: 600;
    }

    p {
        color: #4B5563;
        font-size: 0.9rem;
        font-weight: 400;
        margin: 0;
    }
`;

export const DatepickerContainer = styled.div`
    
`;