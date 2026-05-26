import styled from "styled-components";

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ChipGroup = styled.div`
  display: inline-flex;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  padding: 2px;
  background: #f8fafc;
`;

export const Chip = styled.button`
  border: none;
  background: ${({ $active }) => ($active ? "#ffffff" : "transparent")};
  color: ${({ $active }) => ($active ? "#1a202c" : "#64748b")};
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  padding: 4px 12px;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: ${({ $active }) => ($active ? "0 1px 2px rgba(0,0,0,0.04)" : "none")};
  font-family: "SF Pro Text", sans-serif;
`;

export const ChartHolder = styled.div`
  flex: 1;
  min-height: 240px;
  /* Fill the stretched card height so the chart matches the sibling widget's
     height (Active recruiters comparison) instead of only taking content height. */
  height: 100%;
  display: flex;
  flex-direction: column;
  & > * {
    flex: 1;
    min-height: 0;
  }
`;

export const EmptyMsg = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: #94a3b8;
  font-size: 13px;
  min-height: 200px;
`;
