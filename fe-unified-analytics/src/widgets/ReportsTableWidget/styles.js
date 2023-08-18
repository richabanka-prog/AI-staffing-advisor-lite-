import styled from 'styled-components'

export const ReportsTableWidgetContainer = styled.div`
  margin-top: -1.4rem;
`

export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border: 1px solid #EDF2F7;
  background-color: #FFFFFF;

  table {
    height: 60vh;
    overflow-y: auto;
  }
`;
export const EmptyContainer = styled.div`
  height: 60vh;
  width: 100%;
  background-color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
`
export const Text = styled.div`
  color: #374151;
  font-size: 0.9rem;
  font-size: 400;
`