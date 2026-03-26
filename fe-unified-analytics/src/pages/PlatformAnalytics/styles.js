import styled from "styled-components";

export const HCAContainer = styled.div`
  width: 100%;
  height: 100%;
  padding: 2rem;
  padding-bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x: hidden;

  .WidgetDownloadModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  /* justify-content: space-between; */
  /* padding-top: 1rem; */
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
