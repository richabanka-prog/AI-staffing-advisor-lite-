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
  padding-bottom: 64px;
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
  padding-bottom: 124px;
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

// Horizontal-scrollable KPI tile row used by Orders tab Row 0 (Evergreen feature).
// Tiles get fixed min-width so the row overflows when more than ~4 fit; scroll
// arrows are added by the consumer.
export const ScrollableKpiRow = styled.div`
  display: flex;
  align-items: stretch;
  gap: 1.5rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  padding-bottom: 4px;

  /* Every tile in the row stretches to the tallest sibling so the first row of
     widgets (Manager card + Total Hiring / Sourcing + KPI tiles) is height-aligned,
     matching the Overview tab. The wrapping divs flex so their inner card fills. */
  & > * {
    flex: 0 0 auto;
    min-width: 240px;
    display: flex;
  }

  & > * > * {
    width: 100%;
    height: 100%;
  }
`;

export const KpiScrollWrapper = styled.div`
  position: relative;
`;

export const KpiScrollButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $side }) => ($side === "left" ? "left: -8px;" : "right: -8px;")}
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #303f9f;
  color: #ffffff;
  border: none;
  display: ${({ $visible }) => ($visible ? "flex" : "none")};
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  box-shadow: 0 2px 8px rgba(48, 63, 159, 0.25);

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const HighlightTarget = styled.div`
  width: 100%;
  border: 2px solid transparent;
  border-radius: 1rem;
  transition: border-color 0.4s ease;
  scroll-margin-top: 1rem;

  /* When stretched by a flex row (e.g. side-by-side widgets in RowFlex), pass the
     stretched height down so the inner SectionCard fills it instead of only
     taking content height. Harmless in block/column contexts (single child). */
  display: flex;
  flex-direction: column;

  & > * {
    flex: 1;
    min-height: 0;
  }

  &[data-highlighted="true"] {
    border-color: #303f9f;
  }
`;
