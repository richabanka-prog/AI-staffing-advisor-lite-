import styled from "styled-components";

export const TableContainer = styled.div`
  height: 100%;
  min-width: 0;
  border-collapse: separate;
  border-spacing: 0;
  overflow-x: auto;
  overflow-y: auto;
  border-bottom: 1px solid #edf2f7;
  border-right: 1px solid #edf2f7;
  border-left: 1px solid #edf2f7;

  table,
  .divTable {
    min-width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    background-color: #ffffff;
    border: 1px solid #edf2f7;
    table-layout: fixed;
  }

  .tr {
    display: flex;
  }

  tr,
  .tr {
    width: fit-content;
    height: 30px;
  }

  th,
  .th {
    position: relative;
  }

  .resizer {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 1px;
    height: 60%;
    width: 3px;
    border-radius: 5px 0 0 5px;
    background: transparent;
    cursor: col-resize;
    user-select: none;
    touch-action: none;
    opacity: 0;
    transition:
      opacity 0.2s,
      background-color 0.2s;
  }

  .resizer.ltr {
    right: 0;
  }

  .resizer.rtl {
    left: 0;
  }

  .resizer.isResizing {
    background: #cbd5e0;
    opacity: 1;
  }

  th:hover .resizer,
  .th:hover .resizer {
    background: #cbd5e0;
    opacity: 1;
  }

  @media (hover: hover) {
    .resizer {
      opacity: 0;
    }

    th:hover .resizer,
    .th:hover .resizer {
      opacity: 1;
    }
  }
`;
export const EmptyContainer = styled.div`
  min-height: 65vh;
  width: 90vw;
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  left: 0;
`;

export const Thead = styled.thead`
  position: sticky;
  top: 0;
  z-index: 3;
  background: #ffffff;
  /* box-shadow: 0 1px 0 0 #EDF2F7; */

  .tr,
  tr {
    position: sticky;
    top: 0;
    z-index: 1;
  }
  .th,
  th {
    position: sticky;
    top: 0;
    z-index: 1;
  }
`;

export const TotalRowTr = styled.tr`
  position: sticky;
  top: 30px;
  z-index: 2;
  background: #ffffff;
  font-weight: 600;
`;

export const InfiniteScrollLoader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1rem;
  color: #718096;
  font-size: 0.875rem;
  position: sticky;
  left: 0;
  width: 100%;
`;
