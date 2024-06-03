import styled from "styled-components";

const getBulletColor = (type) => {
    switch (type) {
        case 'success':
            return '#43A047';
        case 'danger':
            return '#E35141';
        case 'info':
            return '#718096';
        default:
            return 'white';
    }
}

export const BulletContainer = styled.span`
    height: 0.5rem;
    width: 0.5rem;
    min-width: 0.5rem;
    max-width: 0.5rem;
    border-radius: 50%;
    background-color: ${({ type }) => getBulletColor(type)};
`;
