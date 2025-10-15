import styled from "styled-components";

export const ChatbotAnalyticsContainer = styled.div`
  width: 100%;
  height: calc(100vh - 3.5rem);
  padding: 2rem;
  padding-bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  overflow-x: hidden;

  .WidgetDownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  /* justify-content: space-between; */
  /* padding-top: 1rem; */
`

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 2rem;
  height: 100%;
  overflow-y: scroll;
`
export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`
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

  & > * {
    width: 100%;
    min-height: 350px;
    height: 100%;
  }

  &:first-child {
    max-height: 360px;
  }
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 1rem;
  overflow: hidden;
  background-color: #ffffff;
`;

export const LoadingContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 1rem;
  background-color: #ffffff;
`;
