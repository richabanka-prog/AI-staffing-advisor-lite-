import styled from "styled-components";

export const PerformanceMetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  /* height: 100%; */
  flex: 1;
  background: #ffffff;
  padding: 1rem 1.5rem;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;

  .Table-dropdown {
    z-index: 2;
  }
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Body = styled.div`
  border: 1px solid #edf2f7;
  
  .Table__right-align {
    text-align: right;
    padding-right: 1rem;
    white-space: nowrap;
  }
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border: 1px solid #edf2f7;
`;
export const ProjectedSpend = styled.div`
  color: #374151;
  font-weight: 400;
  font-size: 0.9rem;
  word-break: keep-all;
`;
export const Pacing = styled.span`
  color: ${(props) => props.color};
`;
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6A7185;
`
