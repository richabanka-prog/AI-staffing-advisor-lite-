import styled from "styled-components";

export const ProgrammaticAPIContainer = styled.div`
  display: flex;
  height: 100%;
  width: 100%;
  overflow-y: auto;
  display: grid;
  flex-direction: column;
  gap: 1rem;
  max-width: calc(100vw - 5rem);
`;

export const Row = styled.div`
  display: flex;
  gap: 1rem;

  & > * {
    width: 100%;
    min-height: 300px;
    height: 100%;
  }
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow: hidden;
  background-color: #ffffff;
`;

export const LoadingContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid rgb(208, 213, 221);
  border-radius: 0.3rem;
`;
