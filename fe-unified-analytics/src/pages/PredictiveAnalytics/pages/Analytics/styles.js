import styled from "styled-components";

export const AnalyticsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
  min-height: 0;
`;

export const SubTabsContainer = styled.div`
  margin-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;

  /* Strip the shared Tab component's opaque backgrounds so the bar is transparent */
  & > div {
    background-color: transparent;
  }
  & > div > div {
    background-color: transparent;
  }
  & > div > div:hover {
    background-color: transparent;
  }
`;

export const SubTabLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const AnalyticsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: calc(100% - 5rem);
`;
export const FiltersContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;

  .Predictive__Datepicker {
    white-space: nowrap;
  }
`;
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 108px;
  height: 100%;
  flex: 1;
  overflow-y: auto;
  scrollbar-width: thin;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
`;
export const Row = styled.div`
  display: flex;
  gap: 1.5rem;

  & > * {
    width: 100%;
    min-height: ${(props) => (props.$compact ? "0" : "350px")};
    height: ${(props) => (props.$compact ? "auto" : "100%")};
  }
`;

export const HighlightTarget = styled.div`
  width: 100%;
  border: 2px solid transparent;
  border-radius: 1rem;
  transition: border-color 0.4s ease;
  scroll-margin-top: 1rem;

  &[data-highlighted="true"] {
    border-color: #303f9f;
  }
`;
