import styled from 'styled-components'

export const ViewMoreContainer = styled.div`
  position: relative;
  display: flex;
  background: #f5f5f5;
  height: 90vh;

  .view-more-db {
    height: 100%;
    width: 100%;
    overflow: hidden;
  }

  .view-more-db-iframe {
    height: calc(100vh - 4rem);
    width: calc(100% + 5rem);
    margin: 0 0 0 -3em;
    background: #f5f5f5;
  }

  .view-more-filter-db {
    height: 100%;
    width: 100%;
  }

  .view-more-filter-iframe {
    height: 100%;
    width: 100%;
  }
`;
export const FilterContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0.6rem;
  width: 20%;
  height: 100%;
`;
export const ViewMoreDBContainer = styled.div`
  width: 80%;
  flex: 1;
  margin-left: calc(20% + 0.6rem);
  overflow-y: scroll;
`;