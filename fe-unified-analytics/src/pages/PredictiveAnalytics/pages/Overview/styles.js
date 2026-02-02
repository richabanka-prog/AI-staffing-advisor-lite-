import styled from "styled-components";

export const OverviewContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: calc(100% - 5rem);
  overflow-y: auto;
  padding-top: 1rem;
`;
export const ContentContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  padding-bottom: 2rem;
  flex: 1;
`
export const EmptyContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
`;
export const Col0 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 3;
  height: 100%;
`
export const Col1 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 2;
  height: 100%;
`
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
    /* height: 100%; */
  }
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  background-color: #ffffff;
  min-height: 350px;
`;
export const LoadingContainer = styled.div`
flex: 1;
display: flex;
justify-content: center;
align-items: center;
border-radius: 12px;
background-color: #ffffff;
`;