import styled from "styled-components";

export const TableWidgetContainer = styled.div`
  background: #ffffff;
  position: relative;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${({ hasSearch }) => (hasSearch ? "space-between" : "flex-end")};
  flex: 1;
  gap: 1rem;
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 1rem;
  border: 1px solid #edf2f7;
  border-top: none;
`;
