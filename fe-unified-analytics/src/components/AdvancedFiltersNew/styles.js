import styled from "styled-components";
import { FilterContainer } from "../AdvancedFilters/styles";

export const FilterContainerWithPanel = styled(FilterContainer)`
  > [data-filter-panel] {
    position: absolute;
    top: 130%;
    left: 0;
    z-index: 10;
  }
`;
