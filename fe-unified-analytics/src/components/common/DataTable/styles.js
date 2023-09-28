import styled from "styled-components";

export const TableContainer = styled.div`
  /* overflow: auto scroll; */
  min-height: 65vh;
  border-collapse: separate;
  border-spacing: 0;
  /* border: 1px solid #E8E8E8; */

  @media only screen and (max-height: 650px) {
    height: 65vh;
  }
  @media only screen and (min-height: 650px) and (max-height: 700px) {
    height: 70vh;
  }
  @media only screen and (min-height: 700px) and (max-height: 750px) {
    height: 74vh;
  }
  @media only screen and (min-height: 750px) and (max-height: 800px) {
    height: 76vh;
  }
  @media only screen and (min-height: 800px) and (max-height: 840px) {
    height: 79vh;
  }
  @media only screen and (min-height: 840px) {
    height: 80vh;
  }
  
  
  table,
  .divTable {
    min-width: 100%;
    border-collapse: separate;
    border-spacing: 0;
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
export const EmptyContainer = styled.div`
  min-height: 65vh;
  width: 90vw;
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  left: 0;
`

export const Thead = styled.thead`
  position: sticky;
  top: -1px;
  z-index: 1;

  .tr, tr {
    position: sticky;
    top: 0;
    z-index: 1;
  }
  .th, th {
    position: sticky;
    top: 0;
    z-index: 1;
  }
`;