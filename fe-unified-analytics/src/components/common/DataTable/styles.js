import styled from "styled-components";

export const TableContainer = styled.div`
  overflow: auto;

  table,
  .divTable {
    /* width: 100%!important; */
    border-collapse: collapse;
    background-color: #FFFFFF;
    border: 1px solid #E8E8E8;
  }

  .tr {
    display: flex;
  }

  tr,
  .tr {
    width: fit-content;
    height: 30px;
  }

  .resizer {
    position: absolute;
    right: 0;
    top: 0;
    width: 5px;
    height: 100%;
    cursor: col-resize;
    user-select: none;
    touch-action: none;
  }

  .resizer.isResizing {
    opacity: 1;
  }

  @media (hover: hover) {
    .resizer {
      opacity: 0;
    }

    *:hover > .resizer {
      opacity: 1;
    }
  }
`