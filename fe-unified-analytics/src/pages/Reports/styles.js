import styled from 'styled-components'

export const ReportsContainer = styled.div`

  .ColumnSelectionModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .SearchFilter {
    position: absolute;
    top: 150px;
    left: 100px;
    max-width: 15rem;
  }

  .ExtendedFilter {
    position: absolute;
    top: 150px;
    left: 100px;
    max-width: 15rem;
  }
`
export const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`
export const LeftFilters = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`
export const RightFilters = styled.div`
  display: flex;
  gap: 0.5rem;
`
export const MoreFilter = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: #283593;
  cursor: pointer;
  position: relative;

  .SearchFilter {
    position: absolute;
    top: 0;
    left: 0;
    max-width: 10rem;
  }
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
  cursor: pointer;
`;
export const Content = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`
export const WidgetContainer = styled.div`
  height: calc(100vh - 12rem);
`
export const ReportsTableContainer = styled.div`
  height: 100%;
  width: 100%;
  position: relative;
  
  iframe {
    display: ${props => props.setupDone ? "initial" : "none"};
  }

  .performance-reports-table-iframe {
    height: 100%;
    width: 100%;
  }
`;
export const HeaderMask = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 2.5rem;
  width: 100%;
  background-color: #FFFFFF;
  display: ${props => props.setupDone ? "initial" : "none"};
`;
export const LoaderContainer = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;