import styled from "styled-components";

export const ProgrammaticAPIContainer = styled.div`
  display: flex;
  height: 100%;
  overflow-y: auto;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 2rem;

  .WidgetDownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;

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
  border-radius: 0.5rem;
  overflow: hidden;
  background-color: #ffffff;
`;

export const LoadingContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  /* border: 1px solid rgb(208, 213, 221); */
  border-radius: 0.3rem;
  background-color: #ffffff;
`;
