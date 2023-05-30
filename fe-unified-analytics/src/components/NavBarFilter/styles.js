import styled from "styled-components";

export const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;


    img {
      filter: invert(75%);
    }
  }

  .NavBarFilter__active_filter {
      img {
        filter: invert(100%);
      }
  }
`;
