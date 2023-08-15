import styled from "styled-components";

export const ReportsTableContainer = styled.div`
  height: 100%;
  width: 100%;
  position: relative;
  overflow-y: hidden;
  
  iframe {
    display: ${props => props.setupDone ? "initial" : "none"};
  }

  .job-performance-reports-table-iframe {
    height: 100%;
    width: 100%;
    margin-top: -3rem;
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