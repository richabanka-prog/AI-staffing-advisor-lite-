import styled from "styled-components";
import { Option } from "../../../components/common/OptionsList/styles";
import { Label } from "../../../components/common/RadioButton/styles";

export const GlobalFiltersContainer = styled.div`
  background-color: #ffffff;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  /* width: 100%;
  height: 100%; */
  z-index: 1000;

  ${Option} {
    color: #3D4759;
    font-size: 14px;
    font-weight: 400;
    padding: 0.8rem 1rem;
  }
`;

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem;
`;

export const SearchInput = styled.input`
  border: none;
  outline: none;
  margin-left: 12px;
  font-size: 14px;
  width: 100%;
  color: #718096;
  font-weight: 500;

  &::placeholder {
    color: #94a3b8;
  }
`;

export const FilterList = styled.ul`
  list-style: none;
`;

export const FilterItem = styled.li`
  padding: 0.8rem 1rem;
  font-size: 14px;
  color: #475569;
  cursor: pointer;
  border-radius: 4px;
  min-width: 150px;

  &:hover {
    background-color: #f1f5f9;
  }
`;

export const RadioList = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
  padding: 0.8rem 1rem;

  span {
    color: #3D4759;
    font-size: 14px;
    font-weight: 400;
  }
`;
