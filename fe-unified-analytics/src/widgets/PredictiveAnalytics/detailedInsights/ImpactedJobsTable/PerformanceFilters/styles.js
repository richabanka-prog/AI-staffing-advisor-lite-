import styled from "styled-components";

export const PerformanceFiltersContainer = styled.div`
  display: flex;
  border-radius: 0.3rem;
  border: 1px solid #cbd5e0;
  overflow-x: scroll;
`;
export const Filter = styled.div`
  padding: 0.5rem 1rem;
  cursor: pointer;
  border-right: 1px solid #cbd5e0;
  background-color: ${(props) => (props.active ? "#EDF2F7" : "initial")};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: #edf2f7;
  }

  &:last-child {
    border-right: none;
  }
`;
export const Text = styled.span`
  color: #4b5563;
  font-weight: 500;
  font-size: 0.9rem;
`;
