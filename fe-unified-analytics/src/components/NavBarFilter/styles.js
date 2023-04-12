import styled from "styled-components";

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

  .NavBarFilter__company-filter {
    button {
      color: rgba(255, 255, 255, 0.6);

      img {
        filter: invert(75%);
      }
    }
  }

  .NavBarFilter__client-filter {
    button {
      color: #ffffff;

      img {
        filter: invert(100%);
      }
    }
  }
`;
