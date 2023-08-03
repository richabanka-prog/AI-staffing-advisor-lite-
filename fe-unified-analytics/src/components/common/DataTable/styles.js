import styled from "styled-components";

export const TableContainer = styled.div`
  overflow: auto scroll;
  max-height: 80vh;

  @media only screen and (max-height: 650px) {
    max-height: 52vh;
  }
  @media only screen and (min-height: 650px) and (max-height: 700px) {
    max-height: 58vh;
  }
  @media only screen and (min-height: 700px) and (max-height: 750px) {
    max-height: 60vh;
  }
  @media only screen and (min-height: 750px) and (max-height: 800px) {
    max-height: 62vh;
  }
  @media only screen and (min-height: 800px) and (max-height: 840px) {
    max-height: 65vh;
  }
  
  
  table,
  .divTable {
    min-width: 100%;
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
export const EmptyContainer = styled.div`
  height: 50vh;
  width: 90vw;
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  left: 0;
`