import styled from "styled-components";
import { devices } from "../../../../constants/AppConstants";

export const PerformanceFiltersContainer = styled.div`
  display: flex;
  border-radius: 0.3rem;
  border: 1px solid #cbd5e0;
  margin-left: 2rem;
  margin-right: 1rem;
  overflow-x: scroll;

  @media screen and ${devices.mobile} {
    width: 100%;
    margin-left: 0;
    border: none;
    margin-right: 0;
    gap: 0.75rem;
    margin-top: 1.25rem;
  }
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

  @media screen and ${devices.mobile} {
    border: 1px solid #cbd5e0;
    border-radius: 0.3rem;
    white-space: nowrap; 
  }
`;
export const Text = styled.span`
  color: #4b5563;
  font-weight: 500;
  font-size: 0.9rem;
`;
