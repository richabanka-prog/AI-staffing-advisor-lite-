import styled from 'styled-components';

export const NavBarContainer = styled.div`
    min-height: 3.5rem;
    background-color: #1C2536;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0px 20px 0px 20px;

    svg {
        color: #FFFFFF;
    }
`;

export const LogoContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 2rem;
`;

export const FilterContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 0.8rem;
    color: rgba(255, 255, 255, 0.6);

    button {
        background: transparent;
        border: none;
        font-size: 1rem;

        img {
            filter: invert(75%);
        }
    }

    .NavBar__company-filter {
        button {
            color: rgba(255, 255, 255, 0.6);

            img {
                filter: invert(75%);
            }
        }
    }

    .NavBar__client-filter {
        button {
            color: #FFFFFF;

            img {
                filter: invert(100%);
            }
        }
    }
`;

export const ProfileContainer = styled.div`

`;

export const ProfileLogoContainer = styled.div`
    height: 2rem;
    width: 2rem;
    border-radius: 50%;
    background: #485ABB;
    color: #FFFFFF;
    font-weight: 500;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-transform: uppercase;
    cursor: pointer;
`;
