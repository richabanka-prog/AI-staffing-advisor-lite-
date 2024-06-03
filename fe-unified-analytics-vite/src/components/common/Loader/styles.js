import styled from 'styled-components';

export const LoaderContainer = styled.span`
    .loading-icon {
        font-size: 2rem;
        animation: animate 1s infinite;
    }

    @keyframes animate {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(720deg);
        }
    }
`;
