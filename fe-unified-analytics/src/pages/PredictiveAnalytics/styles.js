import styled from "styled-components";

export const PredictiveAnalyticsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  height: 100%;
  padding: 2rem;
  padding-bottom: 0;
`;

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: 100%;
  padding-bottom: 2rem;
  overflow-y: auto;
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