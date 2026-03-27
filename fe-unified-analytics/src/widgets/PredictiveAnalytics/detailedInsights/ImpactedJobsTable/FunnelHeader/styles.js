import styled from "styled-components";

export const HeaderContainer = styled.div`
  position: relative;
`;

export const HeaderTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  user-select: none;
`;

export const HeaderTitle = styled.div`
  font-weight: 500;
  color: #374151;
`;

export const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  min-width: 140px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 10;
  padding: 4px 0;
`;

export const DropdownItem = styled.div`
  padding: 8px 12px;
  font-family:
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  font-size: 14px;
  line-height: 20px;
  font-weight: ${({ $isSelected }) => ($isSelected ? "600" : "400")};
  color: ${({ $isSelected }) => ($isSelected ? "#303F9F" : "#3D4759")};
  background: ${({ $isSelected }) => ($isSelected ? "#E8EAF6" : "transparent")};
  cursor: pointer;
  text-align: left;

  &:hover {
    background: ${({ $isSelected }) => ($isSelected ? "#E8EAF6" : "#F9FAFB")};
  }
`;
