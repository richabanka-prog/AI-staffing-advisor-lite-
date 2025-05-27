import styled from "styled-components";

export const TableWidgetContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e8eaee;
  position: relative;

  tbody > tr:last-child {
    /* height: ${props => props.empty ? "70vh !important" : "initial"}; */
  }
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 1rem;
  border: 1px solid #edf2f7;
  border-top: none;
`;

export const DownloadContainer = styled.div`
  position: absolute;
  top: 5px;
  right: 0;
  z-index: 100;
`;

