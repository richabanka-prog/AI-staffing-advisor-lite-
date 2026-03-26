import styled from "styled-components";

export const GroupDropdownContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0.2rem;
  box-shadow: 0px 2px 4px -2px #1018280f;
  border: 1px solid #e2e8f0;
  background: #ffffff;
`;
export const Option = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  color: #475569;
  font-size: 0.9rem;
  font-weight: 400;
  padding: 0.6rem 0.8rem;
  border-radius: 0.3rem;
  cursor: pointer;

  &:hover {
    background-color: #d8ddff;
  }
`;
