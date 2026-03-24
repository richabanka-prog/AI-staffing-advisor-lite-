import styled from "styled-components";

export const PublisherAnalyticsContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 2rem 0 0 0;
  height: calc(100vh - 3.5rem);

  .DownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0 3rem;
`;

export const HomeButtonLink = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const HomeButtomText = styled.div`
  color: #283593;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100vh - 3.5rem);
  flex: 1;
  overflow-y: auto;
  gap: 1.5rem;
  padding: 2rem;
`;

export const Row = styled.div`
  display: flex;
  gap: 1.5rem;
  flex: 1;
  max-height: ${({ isLoading, index }) =>
    !isLoading && index === 0 ? "max(41vh, 400px)" : "none"};
`;

export const EmptyContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
`;
