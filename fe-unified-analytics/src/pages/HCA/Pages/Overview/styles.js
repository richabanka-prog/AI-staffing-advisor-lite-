import styled from "styled-components";

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100vh - 3.5rem);
  flex: 1;
  overflow-y: auto;
  gap: 1.5rem;
  padding-bottom: 2rem;
`;
export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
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

  & > * {
    width: 100%;
    min-height: ${(props) => props.minHeight || "350px"};
    height: 100%;
  }

  &:first-child {
    max-height: 360px;
  }
`;

export const SkeletonContainer = styled.div`
  width: ${(props) => props.width || "100%"};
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

export const TabsContainer = styled.div`
  position: absolute;
  top: 3px;
  right: 22rem;
  display: flex;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  width: fit-content;
  overflow: hidden;
  background: #ffffff;

  // Remove gap as we'll handle spacing with borders
  // gap: 1rem;
`;

export const InsightTitle = styled.div`
  color: #252f3f;
  font-size: 18px;
  font-weight: 600;
  line-height: 30px; /* 166.667% */
`;

export const InsightsContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  /* flex-direction: column; */
  /* padding-bottom: 2rem; */
  height: 100%;
  width: 100%;
  flex: 1; // Allow the container to use remaining space
  /* overflow-x: auto; // Allow horizontal scrolling
  overflow-y: hidden; */

  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.3) transparent;

  &::-webkit-scrollbar {
    height: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.3);
    border-radius: 3px;
  }
`;

export const InsightRow = styled.div`
  display: flex;
  gap: 1.5rem;
  overflow-x: scroll;
  /* max-width: fit-content(10em); */
  & > * {
    width: 100%;
    min-height: 350px;
    height: 100%;
    min-width: 33vw;
  }
`;
