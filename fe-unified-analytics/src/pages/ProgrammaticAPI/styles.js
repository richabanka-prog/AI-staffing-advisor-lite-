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
