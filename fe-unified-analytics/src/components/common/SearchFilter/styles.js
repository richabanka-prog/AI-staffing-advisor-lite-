import styled from "styled-components";

export const SearchFilterContainer = styled.div`
  border-radius: 0.5rem;
  /* overflow: hidden; */
  box-shadow: 0px 5px 5px 0px #00000033;
  box-shadow: 0px 3px 14px 0px #0000001f;
  box-shadow: 0px 8px 10px 0px #00000024;
`;
export const DropdownSearch = styled.div`
  padding: 0.6rem 1rem;
  border-top: 1px solid #edf2f7;
  border-bottom: 1px solid #e4e4e4;
  display: flex;
  align-items: center;
  background-color: #ffffff;

  input {
    color: #4a5568;
  }

  input::placeholder {
    color: #9fa6b2;
    font-size: 0.9rem;
  }

  .SearchImg {
    width: 14px;
    height: 14px;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 0.375rem 0.5rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 0.9rem;
`;

export const DropdownOptions = styled.ul`
  list-style: none;
  padding: 0;
  max-height: 16rem;
  overflow-y: scroll;
  background-color: #ffffff;
`;

export const Option = styled.li`
  display: flex;
  align-items: center;
  padding: 1rem;
  cursor: pointer;
  background-color: #fff;
  font-size: 0.9rem;
  font-weight: 400;
  color: #374151;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow-x: visible;

  &:hover {
    background-color: #edf2f7;
  }
`;
export const ExpandableOption = styled.div`
  position: absolute;
  left: 100%;
  top: 0;
  bottom: 0;
  width: 100%;
  z-index: 8;
  /* width: 24px; */
`;
export const EmptySearchResult = styled.p`
  padding: 0.5rem;
  height: 7rem;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #9fa6b2;
`;
export const OptionText = styled.p`
  display: flex;
  align-items: center;
  word-break: break-all;
`;
