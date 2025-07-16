import styled from "styled-components";

export const ImpactedJobsContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  overflow: auto;
  flex: 1;
`
export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  height: 100%;
  /* overflow: auto; */
  border-top: none;
`;
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
`
export const CardTag = styled.div`
  display: inline-block;
  margin-top: 6px;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ color }) => {
    if (color === 'red') return '#FFEBEE';
    if (color === 'orange') return '#FFF3E0';
    if (color === 'green') return '#E8F5E9';
    return '#F4F8FF';
  }
  };
  color: ${({ color }) => {
    if (color === 'red') return '#D32F2F';
    if (color === 'orange') return '#F57C00';
    if (color === 'green') return '#388E3C';
    return '#3B5BDB';
  }
  };
`;