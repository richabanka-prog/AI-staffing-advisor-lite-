import styled from "styled-components";

export const AdvancedFilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;

  .SearchFilter {
    position: absolute;
    top: 130%;
    /* left: 0; */
    max-width: 10rem;
    min-width: 10rem;
    z-index: 2;
  }

  .ExtendedFilter {
    position: absolute;
    top: 130%;
    /* left: 0; */
    max-width: 18rem;
    min-width: 18rem;
    z-index: 2;
  }

  .Multiselect {
    position: absolute;
    top: 130%;
    /* left: 0; */
    max-width: 18rem;
    min-width: 18rem;
    z-index: 2;
    background-color: #FFFFFF;
  }
`
export const MoreFilter = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: #283593;
  cursor: pointer;
`