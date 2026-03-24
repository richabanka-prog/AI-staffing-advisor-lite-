import styled from "styled-components";

export const DetailedInsightsAPIContainer = styled.div`
  width: 100%;
  height: calc(100% - 4.5rem);
  display: flex;
  gap: 1rem;
  padding: 1.5rem;

  .DownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 1rem;
  height: 100%;
  width: 100%;
  flex: 1;
  overflow-y: scroll;
`;

export const EmptyContainer = styled.div`
  min-height: 70vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Row = styled.div`
  display: flex;
  gap: 1.5rem;
  flex: 1;
  max-height: ${({ isLoading, index }) =>
    !isLoading && index === 0 ? "max(41vh, 400px)" : "none"};

  & > * {
    width: 100%;
    min-height: 350px;
    height: 100%;
  }
`;
