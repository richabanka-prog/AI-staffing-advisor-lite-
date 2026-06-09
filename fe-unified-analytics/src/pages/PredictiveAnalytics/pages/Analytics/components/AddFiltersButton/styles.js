import styled from "styled-components";

export const Wrapper = styled.div`
  position: relative;
  display: inline-block;
`;

export const ChipRow = styled.div`
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
`;

export const FilterChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 999px;
  background: #eef2ff;
  color: #303f9f;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
`;

export const ChipClose = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: #303f9f;
  cursor: pointer;
  padding: 0;
  width: 14px;
  height: 14px;
`;

export const Trigger = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  color: #303f9f;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;

  &:hover {
    background: #eef2ff;
  }
`;

export const Popover = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 220px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.1);
  z-index: 50;
  padding: 8px 0;
  max-height: 480px;
  overflow-y: auto;
`;

export const SectionHeader = styled.div`
  font-size: 11px;
  color: #94a3b8;
  font-weight: 500;
  padding: 8px 16px 4px;
  text-transform: none;
`;

export const SectionDivider = styled.div`
  height: 1px;
  background: #f1f5f9;
  margin: 4px 0;
`;

export const Item = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 16px;
  background: transparent;
  border: none;
  text-align: left;
  font-family: inherit;
  font-size: 13px;
  color: #1a202c;
  cursor: pointer;

  &:hover {
    background: #f8fafc;
  }
`;

export const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-bottom: 1px solid #f1f5f9;
`;

export const SearchInput = styled.input`
  border: none;
  outline: none;
  flex: 1;
  font-size: 13px;
  font-family: inherit;
  color: #1a202c;
  background: transparent;

  ::placeholder {
    color: #94a3b8;
  }
`;

export const BackRow = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: transparent;
  border: none;
  border-bottom: 1px solid #f1f5f9;
  width: 100%;
  text-align: left;
  font-family: inherit;
  font-size: 12px;
  color: #475569;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background: #f8fafc;
  }
`;

export const EmptyMsg = styled.div`
  padding: 12px 16px;
  font-size: 12px;
  color: #94a3b8;
`;
