import styled from "styled-components";

export const Table = styled.div`
  /* height: 467px; */
  overflow: auto;
  width: 100%;
  flex: 1;

  table {
    border-collapse: collapse;
    width: 100%;
  }

  thead {
    background-color: #f9fafb;
    position: sticky;
    top: -1px;
    z-index: 1;
    position: relative;

    thead::first-letter {
      text-transform: uppercase;
    }
  }

  td {
    border: 1px solid #edf2f7;
    text-align: left;
    padding: 0.7rem 0.5rem;
    min-width: 8rem;
    height: 3rem;
    text-indent: 12px;
    white-space: nowrap;
  }

  /* thead tr > :first-child {
    background: #f9fafb;
    position: sticky;
    z-index: 3;
    left: 0;
    top: 0;
  }

  tbody tr > :first-child {
    background: #fff;
    position: sticky;
    z-index: 1;
    left: 0;
  } */

  .Table__title {
    color: #6b7280;
    font-size: 0.9rem;
    font-weight: 500;
    white-space: nowrap;
    text-transform: capitalize;

    &::first-letter {
      text-transform: uppercase;
    }
  }
  .Table__text {
    color: #374151;
    font-size: 0.9rem;
    font-weight: 400;
  }

  table,
.divTable {
  /* width: 100% !important; */
  border-collapse: collapse;
  background-color: #FFFFFF;
  border-top: 1px solid #E8E8E8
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
.th,
td,
.td {
  padding: 1rem;
  border: 1px solid #EDF2F7;
  font-size: 0.9rem;
  font-weight: 400;
  color: #374151;
}

th,
.th {
  padding: 2px 4px;
  position: relative;
  font-weight: bold;
  text-align: center;
  height: 30px;
}

td,
.td {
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
  /* background: blue; */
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
`;
