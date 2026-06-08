import styled from "styled-components";

export const IssuesFilterWrapper = styled.div`
  position: relative;
`;
export const IssuesFilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: #ffffff;
  color: #374151;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    background: #f9fafb;
  }

  svg {
    width: 12px;
    height: 12px;
    transition: transform 0.2s;
    transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0)")};
  }
`;
export const IssuesDropdown = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  min-width: 220px;
  max-height: 400px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 10;
  padding: 8px 0;
`;
export const IssuesListContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  max-height: 300px;
`;
export const IssuesDropdownTitle = styled.div`
  padding: 8px 16px 12px;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  border-bottom: 1px solid #e2e8f0;
`;
export const IssueCheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 400;
  color: ${({ $isSelected }) => ($isSelected ? "#1E6FD9" : "#374151")};
  background: ${({ $isSelected }) => ($isSelected ? "#EFF6FF" : "transparent")};

  &:hover {
    background: #f9fafb;
  }

  input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: #1e6fd9;
    cursor: pointer;
  }
`;
export const IssuesDropdownDone = styled.button`
  display: block;
  width: calc(100% - 32px);
  margin: 8px 16px 4px;
  padding: 6px 12px;
  border: none;
  border-top: 1px solid #e2e8f0;
  background: transparent;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: center;
  padding-top: 12px;

  &:hover {
    color: #1e6fd9;
  }
`;
