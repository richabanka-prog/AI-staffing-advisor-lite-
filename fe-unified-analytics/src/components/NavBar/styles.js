import styled from "styled-components";

export const NavBarContainer = styled.div`
  min-height: 3.5rem;
  background-color: #1c2536;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0px 20px 0px 20px;

  svg {
    color: #ffffff;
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
      color: #ffffff;

      img {
        filter: invert(100%);
      }
    }
  }
`;

export const ProfileContainer = styled.div``;
