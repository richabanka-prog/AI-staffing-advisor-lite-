import styled from 'styled-components'

export const TabFilterContainer = styled.div`
  padding: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;
export const Option = styled.div`
  padding: 0.5rem 1rem;
  cursor: pointer;
  border: 1px solid #CBD5E0;
  border-radius: 0.3rem;
  background-color: ${props => props.active ? '#EDF2F7' : 'initial'};

  &:hover {
    background-color: #EDF2F7;
  }
`;
export const Text = styled.span`
  color: #4B5563;
  font-weight: 500;
  font-size: 0.9rem;
`;