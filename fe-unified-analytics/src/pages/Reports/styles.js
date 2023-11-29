import styled from 'styled-components'

export const ReportsContainer = styled.div`
  height: calc(100vh - 4rem);

  .ColumnSelectionModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`
export const FilterContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`
export const LeftFilters = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  .AdvancedFilters_Reports {
    padding: 0.2rem 0.3rem;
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
export const RightFilters = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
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
  cursor: ${props => props.disabled ? "not-allowed" : "pointer"};
`;
export const Content = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: calc(100vh - 6rem);
  overflow: auto;
`
export const WidgetContainer = styled.div`
  overflow-y: scroll;
  flex: 1 1 auto;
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
  top: 10px;
  right: 10px;
  height: 2.5rem;
  width: 20%;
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

export const TabContainer = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: #ffffff;
  align-items: center;

  a {
    text-decoration: none;
  }
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex: 0 0 3rem;
`
export const DownloadReport = styled.button`
  background-color: #283593;
  border: none;
  border-radius: 0.25rem;
  display: flex;
  padding: 0.6rem 1.25rem;
  justify-content: center;
  align-items: center;
  cursor: ${props => props.disabled ? "not-allowed" : "pointer"};
  transition: all 0.3s ease;

  .buttonTextContainer {
    display: flex;
    align-items: center;
  }

  .buttonText {
    color: #ffffff;
    margin-left: 0.5rem;
    font-size: 0.9rem;
    font-style: normal;
    font-weight: 400;
  }

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .loading-svg {
    animation: rotate 3s linear infinite;
  }
`;
