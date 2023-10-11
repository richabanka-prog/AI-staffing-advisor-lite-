import styled from "styled-components";

export const MainContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-x: hidden;

  .embeddedDashboard {
    height: calc(100vh - 12rem);
    width: calc(100% + 3rem);
    margin: 0 1.5rem 0 -1.5rem;
  }

  #looker-dashboard {
    background: #f5f5f5;
  }

  body {
    overflow: hidden;
  }

  .AdvancedFilters_Main {
    padding: 1.2rem 2.3rem;
  }

  .SearchFilter {
    top: 4rem !important;
  }

  .ExtendedFilter {
    top: 4rem !important;
  }

  .Multiselect {
    top: 4rem !important;
  }
`
export const EmptyContainer = styled.div`
  height: 90vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;