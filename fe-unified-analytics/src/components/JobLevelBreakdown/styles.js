import styled from 'styled-components'

export const JgBreakdownContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: #f5f5f5;
  height: calc(100vh - 6rem);
  padding: 1.5rem;

  .ColumnSelectionModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .JobBreakdownTable {
    overflow: auto scroll;
    height: 70vh;
    min-height: 70vh;
    table {
      border: none;
    }
  }

  @media only screen and (max-width: 960px) {
    .view-more-db-iframe {
      width: calc(100% - 1rem);
      /* margin: 0 0 0 0.5rem; */
    }
  }

  @media only screen and (min-width: 960px) and (max-width: 1080px) {
    .view-more-db-iframe {
      width: calc(100% - 1rem);
      /* margin: 0 0 0 0.5rem; */
    }
  }
  @media only screen and (min-width: 1080px) and (max-width: 1360px) {
    .view-more-db-iframe {
      width: calc(100% - 1rem);
      /* margin: 0 0 0 0.5rem; */
    }
  }
  @media only screen and (min-width: 1360px) and (max-width: 1770px) {
    .view-more-db-iframe {
      width: calc(100% - 0.5rem);
      /* margin: 0 0 0 0.5rem; */
    }
  }
`;
export const LoaderContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
`;
export const ReportContainer = styled.div`
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 0.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  flex: 1;
  padding: 0.6rem 0;
`
export const ReportHeader = styled.div`
  padding: 0 0.6rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
`
export const Button = styled.button`
  background-color: #FFFFFF;
  border: 1px solid #E5E7EB;
  border-radius: 0.3rem;
  padding: 0.6rem 0.7rem;
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.9rem;
  cursor: ${props => props.disabled ? "not-allowed" : "pointer"};
`;
export const TableContainer = styled.div`
  border-bottom: 1px solid #E5E7EB;
`
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
`