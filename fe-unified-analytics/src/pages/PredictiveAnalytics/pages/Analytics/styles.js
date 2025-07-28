import styled from "styled-components";

export const AnalyticsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: 100%;
`;

export const FiltersContainer = styled.div`
  display: flex;
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 2rem;
  height: 100%;
  flex: 1;
  overflow-y: scroll;
`
export const EmptyContainer = styled.div`
  min-height: 70vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export const FirstRow = styled.div`
  display: flex;
  gap: 1.5rem;
`
export const FirstRowCol0 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 3;
`
export const FirstRowCol1 = styled.div`
  flex: 2;
`
export const FirstRow00 = styled.div`
  display: flex;
  gap: 1.5rem;
`
export const Row = styled.div`
  display: flex;
  gap: 1.5rem;


  & > * {
    width: 100%;
    min-height: 350px;
    height: 100%;
  }
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 1rem;
  overflow: hidden;
  background-color: #ffffff;
  min-height: 350px;
`;
export const Dialog = styled.div`
  height: 100vh;
  background: #FFFFFF;
  width: 70vw;
  animation: slideInFromRight 0.3s ease-out;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;

  @keyframes slideInFromRight {
    0% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(0);
    }
  }
`
export const LoadingContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 1rem;
  background-color: #ffffff;
`;